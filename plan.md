# Plan: JAG Hausa (Hausa Government Service Guide) - Feature Update

Update the application to include placeholder images for NIN, PVC, and Driver's License sections, and add a specific footer with developer information and image.

## Auth & RLS model
**Auth in scope:** no
**Model:** no_auth_public_read
**RLS strategy:** N/A (UI only update)
**Frontend implication:** No auth session required.

## Migration baseline
**Local migrations in project:** none
**User confirmed proceed on connected DB:** not_applicable

## Scope Summary
- Add representative images/icons to the NIN, PVC, and Driver's License boxes.
- Update the Footer component to include developer credits: "Design and Developed by Mustapha Hashim Maigoro, 08060220688 mmhashim.ug@atbu.edu.ng".
- Include the provided developer image in the footer or credits section.

## Affected Areas
- `src/pages/Home.tsx` or `src/pages/Services.tsx` (wherever the NIN, PVC, Driver's License boxes reside).
- `src/components/Layout/Footer.tsx` (Footer content update).
- Asset management (Developer photo).

## Phases

### Phase 1: Service Box Enhancements
- Locate the components/sections for NIN, PVC, and Driver's License.
- Integrate relevant placeholder images or generated images (e.g., using Unsplash or descriptive alt tags with specific styling).
- Ensure consistent aspect ratios and responsive design.

### Phase 2: Footer & Developer Credits
- Update `src/components/Layout/Footer.tsx`.
- Add the developer's name, phone number, and email.
- Integrate the developer's photo (from attachment) into the footer layout.
- Ensure the footer remains responsive and matches the site's green/white theme.

## Execution Handoff

**Plan status:** ready
**Blocked reason:** none

**Dispatch order:**
1. frontend_engineer — Update UI components and footer with new content and images.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1, 2
- **Scope:** 
    - Update the "NIN", "PVC", and "Driver's License" boxes (likely in `src/pages/Home.tsx` or `src/pages/Services.tsx`) with relevant images.
    - Update `src/components/Layout/Footer.tsx` to include the text: "Design and Developed by Mustapha Hashim Maigoro, 08060220688 mmhashim.ug@atbu.edu.ng".
    - Use the developer photo provided in the prompt (URL: `https://storage.googleapis.com/dala-prod-public-storage/attachments/a75b6296-eb0b-4dde-893e-cf4691a9a1b5/1782255442588_CoEditor_VID_20260622_143408.jpeg`) in the footer.
- **Files:** 
    - `src/pages/Home.tsx`
    - `src/pages/Services.tsx`
    - `src/components/Layout/Footer.tsx`
- **Depends on:** none
- **Acceptance criteria:** 
    - Images are visible in the NIN, PVC, and Driver's License boxes.
    - Footer correctly displays developer information and photo.
    - Mobile responsiveness is maintained.

**Do not dispatch:** 
- supabase_engineer (No database changes required).
