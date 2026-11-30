-- Insert the older event first and the newer one second, so that a
-- listing ordered by rowid DESC keeps the previous newest-first order.
INSERT INTO events (id, title, description, date, image) VALUES
  ('e1', 'A dummy event', 'Join this amazing event and connect with fellow developers.', '2023-02-22', 'https://blog.hubspot.de/hubfs/Germany/Blog_images/Optimize_Marketing%20Events%20DACH%202021.jpg');

INSERT INTO events (id, title, description, date, image) VALUES
  ('0da0d892-7945-48fa-b71e-9084bbd84759', ' A Happy Dog!', ' Really happy.', '2026-12-09', 'https://upload.wikimedia.org/wikipedia/commons/1/18/Dog_Breeds.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original');
