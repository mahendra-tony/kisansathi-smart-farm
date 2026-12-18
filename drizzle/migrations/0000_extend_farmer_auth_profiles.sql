ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS village TEXT,
  ADD COLUMN IF NOT EXISTS farm_size TEXT,
  ADD COLUMN IF NOT EXISTS main_crops TEXT;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone, location, village, farm_size, main_crops)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.phone, NEW.raw_user_meta_data->>'phone', ''),
    NULLIF(NEW.raw_user_meta_data->>'location', ''),
    NULLIF(NEW.raw_user_meta_data->>'village', ''),
    NULLIF(NEW.raw_user_meta_data->>'farm_size', ''),
    NULLIF(NEW.raw_user_meta_data->>'main_crops', '')
  )
  ON CONFLICT (id) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    phone = EXCLUDED.phone,
    location = EXCLUDED.location,
    village = EXCLUDED.village,
    farm_size = EXCLUDED.farm_size,
    main_crops = EXCLUDED.main_crops;
  RETURN NEW;
END;
$$;