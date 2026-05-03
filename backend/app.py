from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector
from mysql.connector import Error
import os
from functools import lru_cache
import time
app = Flask(__name__)
CORS(app)
DB_CONFIG = {'host': os.getenv('DB_HOST', 'localhost'), 'port': int(os.getenv('DB_PORT', 3306)), 'database': os.getenv('DB_NAME', 'services_db'), 'user': os.getenv('DB_USER', 'root'), 'password': os.getenv('DB_PASSWORD', 'mysql@7809'), 'charset': 'utf8mb4', 'use_unicode': True}
_cache: dict = {}
CACHE_TTL = 60

def get_db_connection():
    conn = mysql.connector.connect(**DB_CONFIG)
    return conn

def cache_get(key: str):
    if key in _cache:
        ts, data = _cache[key]
        if time.time() - ts < CACHE_TTL:
            return data
        del _cache[key]
    return None

def cache_set(key: str, data):
    _cache[key] = (time.time(), data)

def row_to_dict(cursor, row) -> dict:
    columns = [col[0] for col in cursor.description]
    d = dict(zip(columns, row))
    for k, v in d.items():
        if hasattr(v, '__float__'):
            try:
                d[k] = float(v)
            except Exception:
                pass
        if hasattr(v, 'isoformat'):
            d[k] = v.isoformat()
    return d

def success_response(data, message='Success', status_code=200, meta=None):
    body = {'success': True, 'message': message, 'data': data}
    if meta:
        body['meta'] = meta
    return (jsonify(body), status_code)

def error_response(message='An error occurred', status_code=500, details=None):
    body = {'success': False, 'message': message}
    if details:
        body['details'] = details
    return (jsonify(body), status_code)
VALID_CATEGORIES = {'Web', 'AI', 'Mobile', 'Design', 'SEO', 'Cloud'}

@app.route('/', methods=['GET'])
def index():
    return (jsonify({'success': True, 'message': 'Services API is running.', 'endpoints': {'all_services': 'GET /services', 'filter_category': 'GET /services?category=Web', 'search': 'GET /services?search=ai', 'pagination': 'GET /services?page=1&limit=6', 'single_service': 'GET /services/<slug>'}}), 200)

@app.route('/services', methods=['GET'])
def get_services():
    category = request.args.get('category', '').strip()
    search = request.args.get('search', '').strip()
    try:
        page = max(1, int(request.args.get('page', 1)))
        limit = min(50, max(1, int(request.args.get('limit', 6))))
    except ValueError:
        return error_response('page and limit must be integers.', 400)
    if category and category not in VALID_CATEGORIES:
        return error_response(f"Invalid category '{category}'. Valid options: {', '.join(sorted(VALID_CATEGORIES))}", 400)
    cache_key = f'services|cat={category}|q={search}|p={page}|l={limit}'
    cached = cache_get(cache_key)
    if cached:
        return (jsonify(cached), 200)
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        conditions = ["status = 'active'"]
        params = []
        if category:
            conditions.append('category = %s')
            params.append(category)
        if search:
            conditions.append('(title LIKE %s OR short_description LIKE %s OR full_description LIKE %s)')
            like = f'%{search}%'
            params.extend([like, like, like])
        where_clause = ' AND '.join(conditions)
        cursor.execute(f'SELECT COUNT(*) FROM services WHERE {where_clause}', params)
        total = cursor.fetchone()[0]
        offset = (page - 1) * limit
        cursor.execute(f'\n            SELECT id, title, slug, short_description, image_url,\n                   category, price, status, created_at\n            FROM services\n            WHERE {where_clause}\n            ORDER BY created_at DESC\n            LIMIT %s OFFSET %s\n            ', params + [limit, offset])
        rows = cursor.fetchall()
        services = [row_to_dict(cursor, row) for row in rows]
        cursor.close()
        conn.close()
        meta = {'total': total, 'page': page, 'limit': limit, 'total_pages': (total + limit - 1) // limit}
        response_body = {'success': True, 'message': 'Services fetched successfully.', 'data': services, 'meta': meta}
        cache_set(cache_key, response_body)
        return (jsonify(response_body), 200)
    except Error as e:
        return error_response('Database error while fetching services.', 500, str(e))
    except Exception as e:
        return error_response('Unexpected server error.', 500, str(e))

@app.route('/services/<string:slug>', methods=['GET'])
def get_service_by_slug(slug):
    if not slug or len(slug) > 150:
        return error_response('Invalid slug.', 400)
    cache_key = f'service|slug={slug}'
    cached = cache_get(cache_key)
    if cached:
        return (jsonify(cached), 200)
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("\n            SELECT id, title, slug, short_description, full_description,\n                   image_url, category, price, status, created_at\n            FROM services\n            WHERE slug = %s AND status = 'active'\n            LIMIT 1\n            ", (slug,))
        row = cursor.fetchone()
        if not row:
            cursor.close()
            conn.close()
            return error_response(f"Service with slug '{slug}' not found.", 404)
        service = row_to_dict(cursor, row)
        cursor.close()
        conn.close()
        response_body = {'success': True, 'message': 'Service fetched successfully.', 'data': service}
        cache_set(cache_key, response_body)
        return (jsonify(response_body), 200)
    except Error as e:
        return error_response('Database error while fetching service.', 500, str(e))
    except Exception as e:
        return error_response('Unexpected server error.', 500, str(e))

@app.errorhandler(404)
def not_found(e):
    return error_response('Endpoint not found.', 404)

@app.errorhandler(405)
def method_not_allowed(e):
    return error_response('Method not allowed.', 405)
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)