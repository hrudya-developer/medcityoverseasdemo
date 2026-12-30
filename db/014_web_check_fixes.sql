-- Fixes from the 29 Dec 2026 web check of medcityoverseas.com: text that
-- lives in the database rather than the code.
--
-- Run once in Hostinger phpMyAdmin (database u467768679_mioc, SQL tab).
-- Safe to run again: each change only matches the old text.

SET NAMES utf8mb4;
START TRANSACTION;

-- Homepage "In short" box: "18 branches across South India" and
-- "25+ study destinations" become "Kerala and Mangalore" and "35+",
-- matching the rest of the site.
UPDATE web_page_seo
SET summary = REPLACE(REPLACE(summary,
        '18 branches across South India', '18 branches across Kerala and Mangalore'),
        '25+ study destinations', '35+ study destinations')
WHERE path = '/'
  AND (summary LIKE '%across South India%' OR summary LIKE '%25+ study destinations%');

-- Contact page "In short" box: the rating is 4.8 from 15,000+ reviews
-- (as the top of the page shows), not 4.3 from 4,000+ students.
UPDATE web_page_seo
SET summary = REPLACE(summary, 'is rated 4.3 by 4,000+ students', 'is rated 4.8 from 15,000+ reviews')
WHERE path = '/contact-us'
  AND summary LIKE '%is rated 4.3 by 4,000+ students%';

-- /destinations: letters that were saved as question marks. The table
-- uses the latin1 character set, which has no A-macron or S-comma, so
-- the plain English spellings are used.
UPDATE tb_destinations
SET language = REPLACE(language, 'M?ORI', 'MAORI')
WHERE language LIKE '%M?ORI%';

UPDATE tb_destinations
SET capital = REPLACE(capital, 'CHI?IN?U', 'CHISINAU')
WHERE capital LIKE '%CHI?IN?U%';

-- Dubai: English is widely used alongside Arabic.
UPDATE tb_destinations
SET language = 'Arabic, English'
WHERE country LIKE 'DUBAI%' AND language = 'Arabic';

-- "Diploma Communication & Creative Industries (Standard)" was tagged
-- Postgraduate; it takes the same level as its Accelerated version at
-- the same institution (Sydney Institute of Business & Technology).
UPDATE tb_courses c
JOIN (
    SELECT u_id, level
    FROM tb_courses
    WHERE course = 'Diploma Communication & Creative Industries (Accelerated)'
      AND level <> 'Postgraduate'
    GROUP BY u_id, level
) sibling ON sibling.u_id = c.u_id
SET c.level = sibling.level
WHERE c.course = 'Diploma Communication & Creative Industries (Standard)'
  AND c.level = 'Postgraduate';

COMMIT;
