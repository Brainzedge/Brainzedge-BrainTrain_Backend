-- BrainTrain LLP + BrainzTalks - Full Platform Schema

CREATE DATABASE braintraindb;
CREATE DATABASE brainztalks_mvp;
GRANT ALL PRIVILEGES ON DATABASE braintraindb TO braintrain;
GRANT ALL PRIVILEGES ON DATABASE brainztalks_mvp TO braintrain;

\c braintraindb;

-- Admin user (password: Admin@1234)
INSERT INTO users (id, email, password, full_name, role, active, created_at, updated_at)
VALUES (gen_random_uuid(), 'admin@braintrainllp.in',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewFVyWJKj6gD8aEi',
    'BrainTrain Admin', 'ADMIN', true, NOW(), NOW())
ON CONFLICT (email) DO NOTHING;

-- Corporate Services (PDF Section 2.1)
INSERT INTO services (id, title, slug, description, icon, order_index, active, created_at) VALUES
    (gen_random_uuid(), 'AI Strategy Consulting', 'ai-strategy', 'End-to-end AI adoption roadmap.', 'brain', 1, true, NOW()),
    (gen_random_uuid(), 'Training & Upskilling', 'training', 'Industry AI training programs.', 'graduation-cap', 2, true, NOW()),
    (gen_random_uuid(), 'MVP Incubation', 'incubation', 'From idea to market-ready products.', 'rocket', 3, true, NOW()),
    (gen_random_uuid(), 'Research & Development', 'research', 'Applied AI research.', 'flask', 4, true, NOW())
ON CONFLICT DO NOTHING;

\c brainztalks_mvp;

-- MVP Admin user (password: Admin@1234)
INSERT INTO mvp_users (id, email, password, full_name, role, active, email_verified, created_at, updated_at)
VALUES (gen_random_uuid(), 'admin@brainztalks.com',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewFVyWJKj6gD8aEi',
    'BrainzTalks Admin', 'ADMIN', true, true, NOW(), NOW())
ON CONFLICT (email) DO NOTHING;
-- 8 ecosystem portals auto-seeded by EcosystemPortalSeeder.java on startup (PDF Section 5 & 6)
