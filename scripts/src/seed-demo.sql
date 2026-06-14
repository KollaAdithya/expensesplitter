-- ============================================================
-- Demo user seed — populates "demo-user-evenup" with rich data
-- Safe to re-run: deletes existing demo data first
-- ============================================================

DO $$
DECLARE
  demo_uid TEXT := 'demo-user-evenup';

  -- Group IDs
  g_trip    INTEGER;
  g_apt     INTEGER;
  g_euro    INTEGER;

  -- Participant IDs — Group 1 (Goa Trip)
  p_demo1   INTEGER;
  p_priya   INTEGER;
  p_rahul   INTEGER;
  p_sneha   INTEGER;

  -- Participant IDs — Group 2 (Apartment)
  p_demo2   INTEGER;
  p_alex    INTEGER;
  p_jordan  INTEGER;

  -- Participant IDs — Group 3 (Euro Trip)
  p_demo3   INTEGER;
  p_maya    INTEGER;
  p_carlos  INTEGER;
  p_sofia   INTEGER;

  -- Expense IDs
  e1 INTEGER; e2 INTEGER; e3 INTEGER; e4 INTEGER; e5 INTEGER;
  e6 INTEGER; e7 INTEGER; e8 INTEGER; e9 INTEGER; e10 INTEGER;
  e11 INTEGER; e12 INTEGER; e13 INTEGER; e14 INTEGER; e15 INTEGER;

BEGIN

  -- ── Wipe existing demo data ──────────────────────────────
  DELETE FROM groups
  WHERE id IN (
    SELECT group_id FROM group_memberships WHERE user_id = demo_uid
  );

  -- ── Ensure demo user row exists ──────────────────────────
  INSERT INTO users (id, email, first_name, last_name, profile_image_url, created_at, updated_at)
  VALUES (demo_uid, 'demo@evenup.app', 'Demo', 'User', NULL, NOW(), NOW())
  ON CONFLICT (id) DO NOTHING;

  -- ════════════════════════════════════════════════════════
  -- GROUP 1: Goa Beach Trip 🏖️
  -- ════════════════════════════════════════════════════════
  INSERT INTO groups (name, emoji, description, simplify_debts, currency, invite_token)
  VALUES ('Goa Beach Trip', '🏖️', 'Long weekend trip to Goa with college friends!', false, 'USD', 'goa-demo-2026')
  RETURNING id INTO g_trip;

  INSERT INTO group_memberships (group_id, user_id) VALUES (g_trip, demo_uid);

  INSERT INTO participants (group_id, name) VALUES (g_trip, 'Demo User') RETURNING id INTO p_demo1;
  INSERT INTO participants (group_id, name) VALUES (g_trip, 'Priya')     RETURNING id INTO p_priya;
  INSERT INTO participants (group_id, name) VALUES (g_trip, 'Rahul')     RETURNING id INTO p_rahul;
  INSERT INTO participants (group_id, name) VALUES (g_trip, 'Sneha')     RETURNING id INTO p_sneha;

  -- Expense 1: Hotel — equal split, paid by Demo User
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_trip, 'Hotel stay (2 nights)', 480.00, p_demo1, 'Accommodation', 'equal',
          'Booked on Booking.com, sea-view room for 4', '2026-05-15', 'none')
  RETURNING id INTO e1;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e1, p_demo1, NULL), (e1, p_priya, NULL), (e1, p_rahul, NULL), (e1, p_sneha, NULL);

  -- Expense 2: Dinner — equal split, paid by Priya
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_trip, 'Beach shack dinner', 95.00, p_priya, 'Food & Drink', 'equal',
          'Amazing seafood! Highly recommend.', '2026-05-15', 'none')
  RETURNING id INTO e2;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e2, p_demo1, NULL), (e2, p_priya, NULL), (e2, p_rahul, NULL), (e2, p_sneha, NULL);

  -- Expense 3: Scooter rentals — exact split, paid by Rahul
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_trip, 'Scooter rentals', 60.00, p_rahul, 'Transport', 'exact',
          'Rahul and Priya shared one scooter', '2026-05-16', 'none')
  RETURNING id INTO e3;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e3, p_demo1, 20.00), (e3, p_priya, 10.00), (e3, p_rahul, 20.00), (e3, p_sneha, 10.00);

  -- Expense 4: Water sports — percentage split, paid by Demo User
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_trip, 'Water sports package', 120.00, p_demo1, 'Entertainment', 'percentage',
          'Parasailing + jet ski. Sneha skipped parasailing.', '2026-05-16', 'none')
  RETURNING id INTO e4;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e4, p_demo1, 30.00), (e4, p_priya, 30.00), (e4, p_rahul, 30.00), (e4, p_sneha, 10.00);

  -- Expense 5: Groceries — equal split, paid by Sneha
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_trip, 'Groceries & snacks', 35.00, p_sneha, 'Food & Drink', 'equal', NULL, '2026-05-16', 'none')
  RETURNING id INTO e5;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e5, p_demo1, NULL), (e5, p_priya, NULL), (e5, p_rahul, NULL), (e5, p_sneha, NULL);

  -- Payment: Priya settles up with Demo User
  INSERT INTO payments (group_id, from_id, to_id, amount, note)
  VALUES (g_trip, p_priya, p_demo1, 80.00, 'Priya settling up for hotel');

  -- Comments
  INSERT INTO expense_comments (expense_id, author_name, text) VALUES
    (e1, 'Priya',     'Great deal! The view was incredible 🌊'),
    (e1, 'Demo User', 'Totally worth it. Booking again next year!'),
    (e2, 'Rahul',     'Best fish curry I''ve ever had 🐟'),
    (e4, 'Sneha',     'Guys I was terrified but it was SO fun 😂');

  -- Activity
  INSERT INTO activity_log (group_id, type, description, metadata) VALUES
    (g_trip, 'member_added',      'Demo User joined the group',                    '{"name":"Demo User"}'),
    (g_trip, 'member_added',      'Priya joined the group',                        '{"name":"Priya"}'),
    (g_trip, 'member_added',      'Rahul joined the group',                        '{"name":"Rahul"}'),
    (g_trip, 'member_added',      'Sneha joined the group',                        '{"name":"Sneha"}'),
    (g_trip, 'expense_added',     'Demo User added "Hotel stay (2 nights)" $480',  '{"amount":"480.00","category":"Accommodation"}'),
    (g_trip, 'expense_added',     'Priya added "Beach shack dinner" $95',          '{"amount":"95.00","category":"Food & Drink"}'),
    (g_trip, 'expense_added',     'Rahul added "Scooter rentals" $60',             '{"amount":"60.00","category":"Transport"}'),
    (g_trip, 'expense_added',     'Demo User added "Water sports package" $120',   '{"amount":"120.00","category":"Entertainment"}'),
    (g_trip, 'expense_added',     'Sneha added "Groceries & snacks" $35',          '{"amount":"35.00","category":"Food & Drink"}'),
    (g_trip, 'payment_recorded',  'Priya paid Demo User $80',                      '{"amount":"80.00"}');

  -- Notifications for demo user
  INSERT INTO notifications (user_id, group_id, type, message, read) VALUES
    (demo_uid, g_trip, 'expense_added',    'Priya added "Beach shack dinner" ($95) in Goa Beach Trip',      false),
    (demo_uid, g_trip, 'expense_added',    'Rahul added "Scooter rentals" ($60) in Goa Beach Trip',         false),
    (demo_uid, g_trip, 'payment_recorded', 'Priya paid you $80 in Goa Beach Trip',                          false);

  -- ════════════════════════════════════════════════════════
  -- GROUP 2: Apartment Expenses 🏠
  -- ════════════════════════════════════════════════════════
  INSERT INTO groups (name, emoji, description, simplify_debts, currency)
  VALUES ('Apartment Expenses', '🏠', 'Monthly shared costs for our flat — rent, bills & more', true, 'USD')
  RETURNING id INTO g_apt;

  INSERT INTO group_memberships (group_id, user_id) VALUES (g_apt, demo_uid);

  INSERT INTO participants (group_id, name) VALUES (g_apt, 'Demo User') RETURNING id INTO p_demo2;
  INSERT INTO participants (group_id, name) VALUES (g_apt, 'Alex')      RETURNING id INTO p_alex;
  INSERT INTO participants (group_id, name) VALUES (g_apt, 'Jordan')    RETURNING id INTO p_jordan;

  -- Expense 6: Rent — exact split
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_apt, 'May rent', 1800.00, p_demo2, 'Housing', 'exact',
          'Demo User has master bedroom, Alex standard, Jordan smallest room', '2026-05-01', 'monthly')
  RETURNING id INTO e6;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e6, p_demo2, 900.00), (e6, p_alex, 600.00), (e6, p_jordan, 300.00);

  -- Expense 7: Electricity — equal split
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_apt, 'Electricity bill', 120.00, p_alex, 'Utilities', 'equal', 'April usage', '2026-05-03', 'monthly')
  RETURNING id INTO e7;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e7, p_demo2, NULL), (e7, p_alex, NULL), (e7, p_jordan, NULL);

  -- Expense 8: Internet — equal split, monthly recurring
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_apt, 'Internet & cable', 60.00, p_demo2, 'Utilities', 'equal', NULL, '2026-05-05', 'monthly')
  RETURNING id INTO e8;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e8, p_demo2, NULL), (e8, p_alex, NULL), (e8, p_jordan, NULL);

  -- Expense 9: Groceries
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_apt, 'Weekly groceries', 85.00, p_jordan, 'Food & Drink', 'equal', 'Whole Foods run', '2026-05-10', 'weekly')
  RETURNING id INTO e9;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e9, p_demo2, NULL), (e9, p_alex, NULL), (e9, p_jordan, NULL);

  -- Expense 10: Netflix
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_apt, 'Netflix subscription', 18.00, p_demo2, 'Entertainment', 'equal', NULL, '2026-05-08', 'monthly')
  RETURNING id INTO e10;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e10, p_demo2, NULL), (e10, p_alex, NULL), (e10, p_jordan, NULL);

  -- Payment: Alex partially settles rent
  INSERT INTO payments (group_id, from_id, to_id, amount, note)
  VALUES (g_apt, p_alex, p_demo2, 500.00, 'Alex partial rent payment');

  -- Comments
  INSERT INTO expense_comments (expense_id, author_name, text) VALUES
    (e6, 'Alex',      'Can we renegotiate room sizes next month? 😅'),
    (e6, 'Demo User', 'Haha, fair point. Let''s chat this weekend.'),
    (e9, 'Jordan',    'Got oat milk and almond butter this time, hope that''s cool');

  -- Activity
  INSERT INTO activity_log (group_id, type, description, metadata) VALUES
    (g_apt, 'member_added',     'Demo User joined the group',                    '{"name":"Demo User"}'),
    (g_apt, 'member_added',     'Alex joined the group',                         '{"name":"Alex"}'),
    (g_apt, 'member_added',     'Jordan joined the group',                       '{"name":"Jordan"}'),
    (g_apt, 'expense_added',    'Demo User added "May rent" $1800',              '{"amount":"1800.00","category":"Housing"}'),
    (g_apt, 'expense_added',    'Alex added "Electricity bill" $120',            '{"amount":"120.00","category":"Utilities"}'),
    (g_apt, 'expense_added',    'Demo User added "Internet & cable" $60',        '{"amount":"60.00","category":"Utilities"}'),
    (g_apt, 'expense_added',    'Jordan added "Weekly groceries" $85',           '{"amount":"85.00","category":"Food & Drink"}'),
    (g_apt, 'expense_added',    'Demo User added "Netflix subscription" $18',    '{"amount":"18.00","category":"Entertainment"}'),
    (g_apt, 'payment_recorded', 'Alex paid Demo User $500',                      '{"amount":"500.00"}');

  -- Notifications
  INSERT INTO notifications (user_id, group_id, type, message, read) VALUES
    (demo_uid, g_apt, 'expense_added',    'Alex added "Electricity bill" ($120) in Apartment Expenses',   true),
    (demo_uid, g_apt, 'expense_added',    'Jordan added "Weekly groceries" ($85) in Apartment Expenses',  true),
    (demo_uid, g_apt, 'payment_recorded', 'Alex paid you $500 in Apartment Expenses',                     true);

  -- ════════════════════════════════════════════════════════
  -- GROUP 3: Euro Trip 2025 ✈️  (EUR currency)
  -- ════════════════════════════════════════════════════════
  INSERT INTO groups (name, emoji, description, simplify_debts, currency, invite_token)
  VALUES ('Euro Trip 2025', '✈️', 'Paris & Amsterdam with the crew — summer 2025', false, 'EUR', 'euro-trip-demo')
  RETURNING id INTO g_euro;

  INSERT INTO group_memberships (group_id, user_id) VALUES (g_euro, demo_uid);

  INSERT INTO participants (group_id, name) VALUES (g_euro, 'Demo User') RETURNING id INTO p_demo3;
  INSERT INTO participants (group_id, name) VALUES (g_euro, 'Maya')      RETURNING id INTO p_maya;
  INSERT INTO participants (group_id, name) VALUES (g_euro, 'Carlos')    RETURNING id INTO p_carlos;
  INSERT INTO participants (group_id, name) VALUES (g_euro, 'Sofia')     RETURNING id INTO p_sofia;

  -- Expense 11: Airbnb Paris
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_euro, 'Airbnb Paris (3 nights)', 620.00, p_demo3, 'Accommodation', 'equal',
          'Lovely flat in Le Marais district', '2025-07-10', 'none')
  RETURNING id INTO e11;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e11, p_demo3, NULL), (e11, p_maya, NULL), (e11, p_carlos, NULL), (e11, p_sofia, NULL);

  -- Expense 12: Eiffel Tower tickets
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_euro, 'Eiffel Tower tickets', 72.00, p_maya, 'Entertainment', 'equal',
          'Summit level tickets!', '2025-07-11', 'none')
  RETURNING id INTO e12;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e12, p_demo3, NULL), (e12, p_maya, NULL), (e12, p_carlos, NULL), (e12, p_sofia, NULL);

  -- Expense 13: Train Paris → Amsterdam
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_euro, 'Thalys train Paris→Amsterdam', 180.00, p_carlos, 'Transport', 'equal',
          'High-speed train, only 3.5 hours!', '2025-07-13', 'none')
  RETURNING id INTO e13;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e13, p_demo3, NULL), (e13, p_maya, NULL), (e13, p_carlos, NULL), (e13, p_sofia, NULL);

  -- Expense 14: Fancy dinner
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_euro, 'Dinner at Café de Flore', 240.00, p_demo3, 'Food & Drink', 'percentage',
          'Sofia had the tasting menu, rest had standard', '2025-07-12', 'none')
  RETURNING id INTO e14;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e14, p_demo3, 22.00), (e14, p_maya, 22.00), (e14, p_carlos, 22.00), (e14, p_sofia, 34.00);

  -- Expense 15: Museum passes
  INSERT INTO expenses (group_id, description, amount, paid_by_id, category, split_type, notes, expense_date, recurrence)
  VALUES (g_euro, 'Museum pass (Louvre + Orsay)', 90.00, p_sofia, 'Entertainment', 'equal', NULL, '2025-07-11', 'none')
  RETURNING id INTO e15;
  INSERT INTO expense_splits (expense_id, participant_id, custom_amount) VALUES
    (e15, p_demo3, NULL), (e15, p_maya, NULL), (e15, p_carlos, NULL), (e15, p_sofia, NULL);

  -- Payments: Carlos and Sofia settle with Demo User
  INSERT INTO payments (group_id, from_id, to_id, amount, note)
  VALUES (g_euro, p_carlos, p_demo3, 155.00, 'Carlos settling Airbnb + dinner share');
  INSERT INTO payments (group_id, from_id, to_id, amount, note)
  VALUES (g_euro, p_sofia, p_demo3, 155.00, 'Sofia settling up');

  -- Comments
  INSERT INTO expense_comments (expense_id, author_name, text) VALUES
    (e11, 'Maya',      'The view from the balcony was 🤌 perfect'),
    (e11, 'Demo User', 'Definitely staying in Le Marais again next time'),
    (e12, 'Carlos',    'The summit at sunset was breathtaking 😍'),
    (e13, 'Sofia',     'Can we do this every summer?? 🥐🧇'),
    (e14, 'Maya',      'Sofia the tasting menu was SO worth it'),
    (e14, 'Sofia',     'I still dream about that foie gras 😌');

  -- Activity
  INSERT INTO activity_log (group_id, type, description, metadata) VALUES
    (g_euro, 'member_added',     'Demo User joined the group',                               '{"name":"Demo User"}'),
    (g_euro, 'member_added',     'Maya joined the group',                                    '{"name":"Maya"}'),
    (g_euro, 'member_added',     'Carlos joined the group',                                  '{"name":"Carlos"}'),
    (g_euro, 'member_added',     'Sofia joined the group',                                   '{"name":"Sofia"}'),
    (g_euro, 'expense_added',    'Demo User added "Airbnb Paris (3 nights)" €620',           '{"amount":"620.00","category":"Accommodation"}'),
    (g_euro, 'expense_added',    'Maya added "Eiffel Tower tickets" €72',                    '{"amount":"72.00","category":"Entertainment"}'),
    (g_euro, 'expense_added',    'Carlos added "Thalys train Paris→Amsterdam" €180',         '{"amount":"180.00","category":"Transport"}'),
    (g_euro, 'expense_added',    'Demo User added "Dinner at Café de Flore" €240',           '{"amount":"240.00","category":"Food & Drink"}'),
    (g_euro, 'expense_added',    'Sofia added "Museum pass (Louvre + Orsay)" €90',           '{"amount":"90.00","category":"Entertainment"}'),
    (g_euro, 'payment_recorded', 'Carlos paid Demo User €155',                               '{"amount":"155.00"}'),
    (g_euro, 'payment_recorded', 'Sofia paid Demo User €155',                                '{"amount":"155.00"}');

  -- Notifications
  INSERT INTO notifications (user_id, group_id, type, message, read) VALUES
    (demo_uid, g_euro, 'expense_added',    'Maya added "Eiffel Tower tickets" (€72) in Euro Trip 2025',            false),
    (demo_uid, g_euro, 'expense_added',    'Carlos added "Thalys train Paris→Amsterdam" (€180) in Euro Trip 2025', false),
    (demo_uid, g_euro, 'expense_added',    'Sofia added "Museum pass (Louvre + Orsay)" (€90) in Euro Trip 2025',   false),
    (demo_uid, g_euro, 'payment_recorded', 'Carlos paid you €155 in Euro Trip 2025',                               false),
    (demo_uid, g_euro, 'payment_recorded', 'Sofia paid you €155 in Euro Trip 2025',                                false);

END $$;
