-- Allow NGOs to claim available donations.
CREATE POLICY "NGOs can claim available donations" ON public.donations
FOR UPDATE
USING (status = 'available' AND assigned_ngo_id IS NULL)
WITH CHECK (assigned_ngo_id = auth.uid());
