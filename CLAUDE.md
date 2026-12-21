# Shantal Yoga: Documento de ejercicios

Statični alat koji pravi mesečne planove časa joge kao Word fajl (.docx), po uzoru na `~/Downloads/2025 02 Febrero_compressed.docx`. Hostuje se na GitHub Pages i mora da radi i lokalno (`file://`), bez interneta.

**Glavni cilj: Word fajl što manji.** Svaka slika se svodi tačno na veličinu prikaza u dokumentu (cm × dpi) i kompresuje u JPG.

## Pravila
- Sav tekst u interfejsu (dugmad, poruke, aria-label, title) je na španskom, sa „tú“ imperativom („Elige“, „Añade“). Bez crtice „—“.
- Šabloni se u interfejsu zovu „ejercicios“; interno (kod, IndexedDB, fajlovi) „templates“.
- Komentari u kodu na engleskom. Ovaj fajl i `TEHNICKI-OPIS.md` na srpskom, README na engleskom.
- Bez servera, build koraka i bundlera. Jedina zavisnost: JSZip 3.10.1 u `vendor/jszip.min.js`.
- Uvek svetla tema, bez tamne teme i bez `prefers-color-scheme` pravila.
- Vidljiv fokus za tastaturu, responsivnost do mobilnog, `prefers-reduced-motion`.
- Logo je uvek isti i ne menja se iz interfejsa: `logo.png` (providan PNG, 944×346) i `LOGO_B64` u `index.html`.
- Pregled, Word i PDF koriste isti model rasporeda (`layoutRows`, `computeLayout`). Izmena mera mora da važi za sva tri.
- Brisanje nema potvrdu; umesto toga obaveštenje sa „Undo“.
- Posle izmene interfejsa proveri da koraci vodiča (`STEPS` u `guia.js`, selektori u `at`) i dalje pokazuju na postojeće elemente.
- Nova poboljšanja samo na zahtev (npr. ručni prelom strane, opis ispod vežbe).

## Fajlovi
- `index.html`: glavni alat (uređivanje, izvoz u Word i PDF, otvaranje postojećeg .docx). Rad se čuva u IndexedDB `slike-u-word`.
- `batch.html`: smanjuje mnogo .docx i .odt fajlova jedan po jedan; svaki izlaz je .docx.
- `templates.html` + `templates-store.js`: šabloni vežbi u IndexedDB `shantal-templates`.
- `shantal-templates.zip`: objavljen paket šablona. Pravi se sa `python3 tools/build.py "New Yoga Files" shantal-templates.zip`. `New Yoga Files/` je privatan (u `.gitignore`).
- `shantal-yoga-ejercicios.xlsx`: objavljen godišnji pregled vežbi. Posle novih planova pokreni `tools/yearly_xlsx.py` i objavi.
- `guia.js` + `guia.css`: vodič („Guía“) za sve tri stranice.

## Detalji
`TEHNICKI-OPIS.md` sadrži mere dokumenta, algoritme rasporeda i preloma, otvaranje .docx, batch smanjenje, izvlačenje i spajanje šablona, vodič, pretragu, PDF, favicon, nazive u interfejsu, Excel i rezultate testova. Otvori samo odeljak koji ti treba.
