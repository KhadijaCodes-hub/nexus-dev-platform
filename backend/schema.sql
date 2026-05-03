



CREATE DATABASE IF NOT EXISTS services_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE services_db;


DROP TABLE IF EXISTS services;

CREATE TABLE services (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(150)    NOT NULL,
    slug        VARCHAR(150)    NOT NULL UNIQUE,
    short_description VARCHAR(300) NOT NULL,
    full_description  TEXT        NOT NULL,
    image_url   VARCHAR(500)    NOT NULL DEFAULT 'https://via.placeholder.com/600x400',
    category    ENUM('Web', 'AI', 'Mobile', 'Design', 'SEO', 'Cloud') NOT NULL,
    price       DECIMAL(10,2)   DEFAULT NULL,
    status      ENUM('active','inactive') NOT NULL DEFAULT 'active',
    created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;





INSERT INTO services (title, slug, short_description, full_description, image_url, category, price, status) VALUES

('Custom Web Development',
 'custom-web-development',
 'We build fast, scalable, and beautiful websites tailored to your business needs using modern technologies.',
 '<p>Our <strong>Custom Web Development</strong> service delivers end-to-end solutions for your digital presence. We handle everything from initial wireframing and UI/UX design to backend architecture and deployment.</p><ul><li>Responsive and mobile-first design</li><li>SEO-optimised markup and performance tuning</li><li>REST API integration</li><li>CMS integration (WordPress, Strapi, etc.)</li><li>Post-launch maintenance and support</li></ul><p>We use the latest frameworks like React, Next.js, and Flask to ensure your site is fast, secure, and future-proof.</p>',
 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80',
 'Web', 1500.00, 'active'),

('AI Chatbot Integration',
 'ai-chatbot-integration',
 'Integrate intelligent AI-powered chatbots into your platform to automate customer support 24/7.',
 '<p>Deploy a smart <strong>AI Chatbot</strong> trained on your business data to handle FAQs, lead generation, and support tickets automatically.</p><ul><li>OpenAI / Gemini API integration</li><li>Custom knowledge base training</li><li>Multi-language support</li><li>Seamless CRM integration</li><li>Analytics dashboard</li></ul><p>Reduce support costs by up to 60% while improving customer satisfaction with instant, accurate responses.</p>',
 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
 'AI', 2200.00, 'active'),

('Mobile App Development',
 'mobile-app-development',
 'Native and cross-platform mobile apps for iOS and Android that delight users and drive engagement.',
 '<p>We craft <strong>mobile applications</strong> that users love. From concept to App Store, our team manages the entire lifecycle of your mobile product.</p><ul><li>React Native & Flutter development</li><li>Native iOS (Swift) and Android (Kotlin)</li><li>Offline-first architecture</li><li>Push notifications & real-time sync</li><li>App Store & Play Store deployment</li></ul><p>Our mobile solutions are tested on 50+ devices to ensure flawless performance across all screen sizes.</p>',
 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80',
 'Mobile', 3000.00, 'active'),

('UI/UX Design',
 'ui-ux-design',
 'Beautiful, user-centered designs that convert visitors into customers through intuitive experiences.',
 '<p>Great design is the bridge between your product and your users. Our <strong>UI/UX Design</strong> service focuses on creating interfaces that are both visually stunning and functionally effective.</p><ul><li>User research & persona creation</li><li>Wireframing & prototyping (Figma)</li><li>Usability testing</li><li>Design system creation</li><li>Handoff-ready assets for developers</li></ul><p>We follow WCAG 2.1 accessibility guidelines to ensure your product is usable by everyone.</p>',
 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80',
 'Design', 800.00, 'active'),

('SEO & Digital Marketing',
 'seo-digital-marketing',
 'Rank higher on Google and drive organic traffic with our data-driven SEO and marketing strategies.',
 '<p>Our <strong>SEO & Digital Marketing</strong> service helps your business get found by the right people at the right time.</p><ul><li>Technical SEO audit & fixes</li><li>Keyword research & content strategy</li><li>On-page & off-page optimisation</li><li>Google Ads & Meta Ads management</li><li>Monthly performance reports</li></ul><p>Clients typically see a 3x increase in organic traffic within 6 months of our engagement.</p>',
 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&q=80',
 'SEO', 500.00, 'active'),

('Cloud Deployment & DevOps',
 'cloud-deployment-devops',
 'Deploy, scale, and monitor your applications on AWS, GCP, or Azure with full CI/CD automation.',
 '<p>Take your infrastructure to the next level with our <strong>Cloud & DevOps</strong> services. We architect, deploy, and maintain cloud-native solutions that scale with your business.</p><ul><li>AWS / GCP / Azure setup & migration</li><li>Docker & Kubernetes orchestration</li><li>CI/CD pipeline (GitHub Actions, Jenkins)</li><li>Infrastructure as Code (Terraform)</li><li>24/7 monitoring & alerting</li></ul><p>We bring enterprise-grade reliability to startups and growing businesses at an affordable cost.</p>',
 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=600&q=80',
 'Cloud', 1800.00, 'active'),

('Legacy System Modernisation',
 'legacy-system-modernisation',
 'Transform your outdated legacy systems into modern, cloud-ready applications without disrupting operations.',
 '<p>Modernise your <strong>legacy systems</strong> with zero downtime. We migrate and refactor old codebases into maintainable, scalable architectures.</p><ul><li>Code audit & technical debt assessment</li><li>Incremental migration strategy</li><li>API-first redesign</li><li>Database migration & optimisation</li><li>Staff training & documentation</li></ul>',
 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80',
 'Web', 4000.00, 'inactive');




SELECT id, title, category, status FROM services;