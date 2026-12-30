-- One brand name: "Medcity Overseas" becomes "Medcity Study Abroad" in the
-- text stored in the database (page SEO text, blog posts, events).
-- Run once in Hostinger phpMyAdmin (database u467768679_mioc, SQL tab).
-- Safe to run again: it only changes rows that still say Medcity Overseas.

START TRANSACTION;

UPDATE web_page_seo
SET meta_title = REPLACE(REPLACE(REPLACE(meta_title, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    meta_description = REPLACE(REPLACE(REPLACE(meta_description, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    og_image_alt = REPLACE(REPLACE(REPLACE(og_image_alt, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    summary = REPLACE(REPLACE(REPLACE(summary, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    faqs = REPLACE(REPLACE(REPLACE(faqs, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad')
WHERE meta_title LIKE '%Medcity Overseas%'
   OR meta_description LIKE '%Medcity Overseas%'
   OR og_image_alt LIKE '%Medcity Overseas%'
   OR summary LIKE '%Medcity Overseas%'
   OR faqs LIKE '%Medcity Overseas%';

UPDATE tb_blog_web
SET title = REPLACE(REPLACE(REPLACE(title, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    blog = REPLACE(REPLACE(REPLACE(blog, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    alt_text1 = REPLACE(REPLACE(REPLACE(alt_text1, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    alt_text2 = REPLACE(REPLACE(REPLACE(alt_text2, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    meta_title = REPLACE(REPLACE(REPLACE(meta_title, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    meta_description = REPLACE(REPLACE(REPLACE(meta_description, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    summary = REPLACE(REPLACE(REPLACE(summary, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    faqs = REPLACE(REPLACE(REPLACE(faqs, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    author_name = REPLACE(REPLACE(REPLACE(author_name, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    reviewer_name = REPLACE(REPLACE(REPLACE(reviewer_name, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad')
WHERE title LIKE '%Medcity Overseas%'
   OR blog LIKE '%Medcity Overseas%'
   OR alt_text1 LIKE '%Medcity Overseas%'
   OR alt_text2 LIKE '%Medcity Overseas%'
   OR meta_title LIKE '%Medcity Overseas%'
   OR meta_description LIKE '%Medcity Overseas%'
   OR summary LIKE '%Medcity Overseas%'
   OR faqs LIKE '%Medcity Overseas%'
   OR author_name LIKE '%Medcity Overseas%'
   OR reviewer_name LIKE '%Medcity Overseas%';

UPDATE web_events
SET title = REPLACE(REPLACE(REPLACE(title, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    subtitle = REPLACE(REPLACE(REPLACE(subtitle, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    summary = REPLACE(REPLACE(REPLACE(summary, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    description = REPLACE(REPLACE(REPLACE(description, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad'),
    poster_alt = REPLACE(REPLACE(REPLACE(poster_alt, 'Medcity Overseas', 'Medcity Study Abroad'), 'Medcity Study Abroad study abroad', 'Medcity Study Abroad'), 'Medcity Study Abroad Study Abroad', 'Medcity Study Abroad')
WHERE title LIKE '%Medcity Overseas%'
   OR subtitle LIKE '%Medcity Overseas%'
   OR summary LIKE '%Medcity Overseas%'
   OR description LIKE '%Medcity Overseas%'
   OR poster_alt LIKE '%Medcity Overseas%';

COMMIT;
