# LOBO — AI product photo prompts (front + back)

Use these with an image model that accepts a **reference image** (for example GPT Image, Gemini / Nano Banana, Midjourney `--cref`/image prompt, or Flux Kontext). Attach the reference photo, then paste the prompt.

**Output spec for the website:** 3:4 portrait, at least 1536 × 2048 px, JPG. This matches the product cards on the site, so the new photos drop straight into `public/images/` with no cropping.

**Why no models:** these are ghost-mannequin / flat-lay shots. The garment is the hero, the coloured fabric stands out on white, and the photos stay family-friendly for a Pakistani audience.

---

## 1. Master prompt (fill in the brackets)

### Front
```
Professional e-commerce product photograph of the exact garment in the reference image: [GARMENT DESCRIPTION]. Front view, centred, shown on an invisible ghost mannequin so the garment keeps a natural 3D shape with no person, no mannequin and no hanger visible. Pure seamless white background (#FFFFFF), no props, no floor line, no text, no watermark. Soft, even studio lighting from a large front softbox with gentle fill, so the true fabric colour is accurate and saturated and the texture (knit, fleece, denim weave, stitching) is crisp. Only a very soft, subtle contact shadow directly beneath the garment. Keep every design detail identical to the reference: colours, logo placement and size, trims, buttons, pockets, seams and print. Do not add or invent any graphics, text or logos. Ultra-sharp focus, high resolution, catalogue quality, 3:4 portrait, garment fills about 80% of the frame with even white margins.
```

### Back
```
Professional e-commerce product photograph of the BACK of the exact garment in the reference image: [GARMENT DESCRIPTION]. Back view, centred, on an invisible ghost mannequin, no person, no mannequin and no hanger visible. Pure seamless white background (#FFFFFF), no props, no text, no watermark. Same soft, even studio lighting, same scale, framing and camera height as the front shot so the two images match as a pair. Accurate, saturated fabric colour and crisp texture. Show the back construction realistically: [BACK DETAILS]. Do not invent prints, logos or text on the back unless described. Only a very soft contact shadow beneath. Ultra-sharp, catalogue quality, 3:4 portrait, garment fills about 80% of the frame.
```

### Negative prompt (for models that support one)
```
person, model, face, skin, hands, mannequin, hanger, hook, rack, background scene, gradient background, grey background, props, plants, furniture, text, watermark, logo changes, extra logos, extra pockets, wrong colour, colour shift, wrinkles, creases, lint, blur, low resolution, harsh shadow, reflections, cropped garment
```

---

## 2. Men — LOBO Varsity Jackets (Rs 1,999)

Reference: the posters in `assets/` (Black, Forest Green, Chocolate Brown).

**Garment description (paste into `[GARMENT DESCRIPTION]`, change the colour):**
```
a LOBO varsity bomber jacket with a [deep black / forest green / chocolate brown] fleece body and cream off-white sleeves, a cream-and-[body colour] striped rib-knit collar, cuffs and hem, a white snap-button front placket with seven snaps, two welt pockets with cream piping, and a small white LOBO wolf-head logo with the LOBO wordmark embroidered on the left chest
```

**Back details (paste into `[BACK DETAILS]`):**
```
a clean, plain [body colour] back panel with no print, cream sleeves continuing to the striped rib cuffs, and the striped rib collar and hem wrapping all the way around
```
> If the real jackets have a back print, replace this with a description of it. Otherwise the AI will keep the back plain.

| Colour | Body colour words | File name to save as |
|---|---|---|
| Black | deep black | `varsity-black-front.jpg` / `varsity-black-back.jpg` |
| Forest Green | forest green | `varsity-green-front.jpg` / `varsity-green-back.jpg` |
| Chocolate Brown | chocolate brown | `varsity-brown-front.jpg` / `varsity-brown-back.jpg` |

---

## 3. Men — Cream tribal-print trousers

Reference: `assets/WhatsApp Image 2026-12-11 at 10.40.35 PM.jpeg`

**Garment description:**
```
relaxed straight-leg jogger trousers in cream / ivory cotton jersey with an elastic waistband, a black flat drawstring, side pockets, and a large black tribal flame-style graphic printed on the lower front of each leg, from the knee down to the hem, mirrored left and right
```
Front prompt: use the master **Front** prompt. Add: *"lay the trousers straight and symmetrical, legs slightly apart, the waistband shown open and round."*

**Back details:**
```
the plain cream back with the elastic waistband, a straight back seam, and the tribal print visible only where it wraps around the side of the lower legs. Do not add new artwork
```
> Check the real trousers. If the print also continues on the back, describe it here.

Save as: `trousers-cream-tribal-front.jpg` / `trousers-cream-tribal-back.jpg`

---

## 4. Women — Wide-leg & cargo jeans

Reference: the 4-jeans screenshot (black wide-leg, light-wash wide-leg, ice-wash wide-leg, mid-wash cargo).

> These reference photos come from another retailer's site. Use them only as style references to generate **your own** product images of **your own stock**. Do not upload the retailer's photos themselves to the LOBO site.

**Garment descriptions (one per pair):**

| Style | `[GARMENT DESCRIPTION]` | Save as |
|---|---|---|
| Black wide-leg | high-rise wide-leg jeans in solid washed black denim, five-pocket styling, silver metal button and rivets, belt loops, full-length straight wide legs | `jeans-black-wide-front.jpg` / `-back.jpg` |
| Light-wash wide-leg | high-rise wide-leg jeans in light blue stone-wash denim with subtle fading on the thighs, five-pocket styling, metal button, full-length wide legs | `jeans-lightwash-wide-front.jpg` / `-back.jpg` |
| Ice-wash wide-leg | high-rise relaxed wide-leg jeans in very pale ice-blue bleached denim, five-pocket styling, metal button, long wide legs | `jeans-icewash-wide-front.jpg` / `-back.jpg` |
| Mid-wash cargo | high-rise wide-leg cargo jeans in mid-blue denim with large flap cargo pockets on the outer thighs, five-pocket styling, metal button, full-length wide legs | `jeans-midwash-cargo-front.jpg` / `-back.jpg` |

Front: use the master **Front** prompt. Add: *"shown as a clean ghost-mannequin bottom, waistband open and round, legs straight and full-length, hem visible."*

**Back details (all four):**
```
two back patch pockets with matching contrast stitching, a back yoke, a centre back seam and belt loops, with the same wash and fading pattern as the front[, plus the outer cargo pockets visible on the sides for the cargo style]
```

---

## 5. Homepage cover (hero banner)

**References to attach:** the current cover image (for composition, lighting and backdrop), plus the product photos for each item you want worn, e.g. `public/images/varsity-black-front.jpg`, `varsity-green-front.jpg`, `varsity-brown-front.jpg` and `assets/Cream Joggers with Tribal Flame Prints.png`.

**Size:** 21:9 wide, at least 2560 × 1100 px. The left 40% must stay empty: the headline "WEAR YOUR CONFIDENCE." and the buttons sit there. On phones the site crops to the centre-right, so keep the people between 40% and 95% of the width.

```
Wide fashion campaign cover photo for the Pakistani menswear brand LOBO Clothing, using the first reference image for composition, lighting and backdrop. A seamless soft teal-blue studio backdrop (#8FB5B9 to #A9C7CB) with a smooth floor and a gentle vignette. Keep the LEFT 40% of the frame completely empty — only clean backdrop and soft floor, no people, no props, no text — so a headline can be placed there.

On the right side, a confident group of four young South Asian men aged 22–30, well-groomed with neat beards and natural dark hair, posed like an editorial lookbook: one standing tall with hands in pockets, one seated on a low grey concrete block leaning forward with clasped hands, one with arms crossed in the back row, one walking mid-stride. Relaxed, confident, friendly expressions.

They wear the exact LOBO varsity jackets from the product reference images, reproduced faithfully: [black body / forest green body / chocolate brown body] with cream off-white sleeves, cream striped rib collar, cuffs and hem, white snap buttons, and the small white LOBO wolf logo on the left chest. Layer each jacket over a plain white crew-neck T-shirt. Bottoms: [cream joggers with the black tribal flame print on the lower legs, exactly as in the reference / plain black or beige straight trousers]. Clean white sneakers.

[OPTIONAL PRODUCT PROP: e.g. a folded LOBO varsity jacket and a LOBO shopping bag placed on a concrete block at the bottom-right corner.]

Modest, family-friendly styling: everyone fully clothed, no exposed midriff or shoulders. Soft diffused key light from the upper left, gentle fill, crisp fabric texture and accurate garment colours that stand out against the teal backdrop. Photorealistic, sharp focus on faces and logos, premium e-commerce campaign quality. No text, no watermark, no extra brand logos, no other brands.
```

**Negative prompt:**
```
text, letters, watermark, extra logos, other brand logos, people on the left side, cluttered background, bracelets, jewellery props, women in revealing clothes, crop tops, exposed midriff, distorted hands, extra fingers, warped faces, wrong jacket colours, missing wolf logo, blurry, low resolution, harsh shadows
```

**Variations:**
- **One jacket colour as hero:** put the person in the forest green jacket front and centre, slightly larger, with the others softly behind.
- **Include women (modest):** replace one man with a young South Asian woman in a LOBO varsity jacket over a long, loose top and wide-leg jeans, hair open or tied, fully covered and modest.
- **Product-only cover (no models):** the three varsity jackets on invisible ghost mannequins, slightly staggered at different depths on the right, the cream joggers folded on a concrete block, same teal backdrop and empty left side.

When the cover is ready, save it as `public/images/hero.jpg` (or tell me the file and I'll swap it in and adjust the mobile crop).

## 6. Homepage collection cards (Men's Winter / Women's Winter)

**Size:** 4:3 landscape, at least 1600 × 1200 px. The site puts white text ("NEW WINTER RANGE", the title, a line of copy and a button) centred over the **bottom 45%** of the card on a dark gradient. So keep the face and shoulders in the **top half**, centred, with plain backdrop around them. Generate both with the same backdrop and lighting so the two cards match side by side.

### Men's Winter

**References to attach:** `public/images/varsity-black-front.jpg` (or green/brown), and optionally the current Men's card for pose and lighting.

```
Editorial studio portrait for the Pakistani menswear brand LOBO Clothing, 4:3 landscape. A young South Asian man, early 20s, natural dark wavy hair, clean or lightly stubbled, calm confident expression, looking slightly off-camera to the left. Framed from mid-thigh up, centred, his head in the upper third of the frame with comfortable headroom.

He wears the exact LOBO varsity jacket from the reference image, reproduced faithfully: [black / forest green / chocolate brown] body, cream off-white sleeves, cream striped rib collar, cuffs and hem, white snap buttons, small white LOBO wolf logo on the left chest. Worn open over a plain white crew-neck T-shirt, with beige straight trousers. One hand relaxed in the jacket pocket.

Seamless soft grey studio backdrop, light grey (#E4E7E7) at the top fading to a deeper charcoal grey towards the bottom of the frame. Soft diffused key light from the front-left, gentle rim light to separate him from the backdrop. Crisp fabric texture, accurate colours, sharp focus on face and logo. Photorealistic premium fashion campaign. No text, no watermark, no other logos or brands.
```

### Women's Winter

**References to attach:** one of the women's jeans photos in `assets/` (or a screenshot of the jeans you want), and optionally the current Women's card for pose and lighting.

```
Editorial studio portrait for the Pakistani fashion brand LOBO Clothing, 4:3 landscape. A young South Asian woman, early 20s, long dark hair worn open or in a low ponytail, natural makeup, warm confident expression, looking at the camera. Framed from the knees up, centred, her head in the upper third of the frame with comfortable headroom.

Modest, family-friendly winter outfit: a long, loose-fitting [cream / charcoal / forest green] knit sweater or oversized hoodie that falls below the hips, with full-length sleeves and a high crew or hood neckline, paired with the exact wide-leg jeans from the reference image, reproduced faithfully ([black wide-leg / light-wash / ice-wash / mid-wash cargo] denim). Optional: a soft plain scarf draped over the shoulders. Fully covered, nothing fitted or revealing. One hand relaxed in the sweater pocket.

Seamless soft grey studio backdrop, light grey (#E4E7E7) at the top fading to a deeper charcoal grey towards the bottom of the frame. Soft diffused key light from the front-right, gentle rim light. Crisp fabric texture, accurate colours, sharp focus on face and garments. Photorealistic premium fashion campaign. No text, no watermark, no other logos or brands.
```

**Negative prompt (both):**
```
text, letters, watermark, other brand logos, "S" logo, sportswear logos, cropped head, face in the lower half of the frame, cluttered background, tight or revealing clothing, crop top, exposed midriff, low neckline, sleeveless, ripped jeans, distorted hands, extra fingers, warped face, wrong jacket colours, missing wolf logo, blurry, low resolution, harsh shadows
```

When ready, save them as `public/images/collection-men.jpg` and `public/images/collection-women.jpg` (or send them to me and I'll swap them in).

## 7. Tips for consistent results

1. **Generate the front first, then attach that front image as a second reference** when you make the back. This keeps colour and scale matched.
2. Keep the **same seed / style settings** for the whole batch so all products look like one shoot.
3. If the colour comes out wrong, add the hex colour: *"fabric colour exactly #1F5A36"* (green), *"#151515"* (black), *"#5A2F1C"* (brown).
4. Reject any image that changes the logo, adds text, or invents pockets. The product must match what the customer receives.
5. To check the white background: it should be pure `#FFFFFF` at the corners. If it is grey, run the image through a background remover and place it on white.

When the photos are ready, drop them into `public/images/` and update the `image` paths in `app/catalog.ts`.
