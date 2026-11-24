/* Additional public-source references v1.2; source claims are distinct from confirmed physical fit. */
window.ATLAS_SOURCES.push(...[{"id":"lafayette1976","name":"Lafayette 1976 audio cartridge catalogue","type":"Historical retail catalogue","url":"https://www.microscopemuseum.eu/catalogues/Lafayette_1976.pdf","notes":"Period specifications for AT-21S conflict with Audio-Technica AT21S/AT21-5D references; discrepancy retained."},{"id":"russellevg","name":"Russell Industries EVG OEM cross-reference","type":"Aftermarket maker cross-reference","url":"https://www.russellind.com/client/download/Xreference-small.pdf","notes":"Audio-Technica original cartridge and needle codes linked to EVG replacements; supplier-listed."},{"id":"stanfield180","name":"Stanfield D180 supplier detail","type":"Australian aftermarket listing","url":"https://www.salinapp.com.au/stanfield-stylus-listing-all-d180","notes":"Specific equivalent codes and compatible cartridge list; 3.0 g relates to listed AT66 variant."},{"id":"dacapoat21","name":"DaCapo Audio AT21 replacement stylus catalogue","type":"Aftermarket retailer catalogue","url":"https://www.dacapoaudio.com/3468-Audio-Technica-AT-21-styli.html","notes":"AT-21-5D, 398-DS, 398-DE, 6067-DS, AN0122, 729-DS; options may have different performance."},{"id":"goldringau","name":"Goldring Stylus Australia replacement stylus catalogue","type":"Australian retailer catalogue","url":"https://goldringstylus.com.au/product-category/styli-record-needles/","notes":"First 27 product entries transcribed; this site advertises 553 category listings and more than 1,300 replacement styli overall. Not fully harvested."},{"id":"pfan1989","name":"Pfanstiehl 1989 Needle & Cartridge Catalog","type":"Historical cross-reference PDF","url":"https://www.gyyv.net/turntable/pfacat.pdf","notes":"Sections I–VII covering needles, cartridge cross-references and turntable models; source registered, full rows not imported."},{"id":"tonarref","name":"Tonar replacement stylus reference list","type":"Historical aftermarket cross-reference","url":"https://www.eltim.eu/data/mediablocks/Tonar%20reference%20list.pdf","notes":"Historical OEM-to-Tonar cross reference; catalogue download registered, not fully transcribed."},{"id":"tonaronline","name":"Tonar Europe","type":"Replacement stylus manufacturer","url":"https://www.tonar.eu/","notes":"Current company and catalogue discovery."},{"id":"goldring-uk","name":"Goldring original cartridges","type":"Manufacturer catalogue","url":"https://www.goldring.co.uk/","notes":"Distinguish UK OEM cartridge maker from Australian Goldring Stylus replacement retailer."},{"id":"vm","name":"Voice of Music Pfanstiehl parts","type":"Historical replacement cross-references","url":"https://www.thevoiceofmusic.com/catalog/part_detail.asp?PNumberBase=211","notes":"Part-level references and original needle equivalences."},{"id":"turntableneedles","name":"TurntableNeedles OEM manufacturer index","type":"Multi-brand fitment index","url":"https://www.turntableneedles.com/find9.asp","notes":"Needle and cartridge model cross-reference; warns OEM fitted cartridge may have been replaced."},{"id":"jico-current","name":"JICO official catalogue","type":"Aftermarket manufacturer","url":"https://jico.online/","notes":"Historical replacement stylus manufacturer, SAS and current aftermarket options."}]);
window.ATLAS_RECORDS.push(...[{"id":"research-cartridge-audio-technica-at-21s","kind":"cartridge","brand":"Audio-Technica","model":"AT-21S","aliases":["AT21S","AT 21 S"],"specs":{"cartridge_type":"Induced magnet (catalogue family)"},"notes":"HISTORICAL SOURCE CONFLICT: original AT21S/AT21-5D identification is spherical 0.5 mil in one AT21 catalogue reference, but a 1976 Lafayette advertisement describes AT-21S as nude Shibata at 1–2 g and 2.7 mV, 5–45kHz. Do not assume the two advertisements describe identical variants; inspect physical stylus and original documentation. Output, compliance, mass not independently reconciled.","fit":[{"target":"hist-stylus-stanfield-soundring-d180","level":"listed","note":"D180 listed for AT21-5D needle family; does not reproduce disputed Shibata claim"}],"source":"dacapoat21","source_url":"https://www.dacapoaudio.com/3468-Audio-Technica-AT-21-styli.html","confidence":"conflicting historical sources","claims":[{"type":"original stylus","value":"AT21-5D spherical 0.5 mil","source":"Historical AT21 catalogue reference / DaCapo","url":"https://www.dacapoaudio.com/3468-Audio-Technica-AT-21-styli.html"},{"type":"1976 advertisement","value":"nude Shibata, 1–2g, 2.7mV, 5–45000Hz","source":"Lafayette 1976","url":"https://www.microscopemuseum.eu/catalogues/Lafayette_1976.pdf"}]},{"id":"research-cartridge-audio-technica-at-21x","kind":"cartridge","brand":"Audio-Technica","model":"AT-21X","aliases":["AT21X"],"specs":{"cartridge_type":"Induced magnet"},"notes":"AT21-EL elliptical OEM needle is listed in EVG cross-reference. This is distinct from AT21S.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-66","kind":"cartridge","brand":"Audio-Technica","model":"AT-66","aliases":["AT66"],"specs":{"cartridge_type":"Induced magnet"},"notes":"AT66-7D spherical replacement listed by Stanfield/EVG.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-at21-5d","kind":"stylus","brand":"Audio-Technica","model":"AT21-5D","aliases":["AT21-5","AT-21 5D"],"specs":{"tip":"Conical / spherical (0.5 mil reported)"},"notes":"Listed AT21/AT21S/AT66 needle family; not equivalent to nude Shibata performance.","fit":[{"target":"research-cartridge-audio-technica-at-21s","level":"listed","note":"Aftermarket source; physical verification required"},{"target":"research-cartridge-audio-technica-at-66","level":"listed","note":"Aftermarket source"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-at21-el","kind":"stylus","brand":"Audio-Technica","model":"AT21-EL","aliases":["AT-21EL"],"specs":{"tip":"Elliptical"},"notes":"AT21X and AT66 family alternative; supplier-listed","fit":[{"target":"research-cartridge-audio-technica-at-21x","level":"listed","note":"Elliptical alternative"},{"target":"research-cartridge-audio-technica-at-66","level":"listed","note":"Supplier-listed alternate tip profile"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-at66-7d","kind":"stylus","brand":"Audio-Technica","model":"AT66-7D","aliases":["AT-66 7D"],"specs":{"tip":"Conical / spherical"},"notes":"OEM number for AT66; physically shared fit family","fit":[{"target":"research-cartridge-audio-technica-at-21s","level":"listed","note":"Aftermarket source; physical verification required"},{"target":"research-cartridge-audio-technica-at-66","level":"listed","note":"Aftermarket source"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2848d","kind":"stylus","brand":"EVG","model":"PM2848D","aliases":["PM 2848 D"],"specs":{"tip":"Conical / spherical"},"notes":"Russell Industries listing for AT21/AT21X/AT66 family","fit":[{"target":"research-cartridge-audio-technica-at-21s","level":"listed","note":"Aftermarket source; physical verification required"},{"target":"research-cartridge-audio-technica-at-66","level":"listed","note":"Aftermarket source"},{"target":"research-cartridge-audio-technica-at-21x","level":"listed","note":"EVG cross-reference"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-tonar-398-ds","kind":"stylus","brand":"Tonar","model":"398-DS","aliases":["00398-DS"],"specs":{"tip":"Spherical"},"notes":"Supplier recommended direct replacement for AT21S/AT66, after-market","fit":[{"target":"research-cartridge-audio-technica-at-21s","level":"listed","note":"Aftermarket source; physical verification required"},{"target":"research-cartridge-audio-technica-at-66","level":"listed","note":"Aftermarket source"}],"source":"dacapoat21","source_url":"https://www.dacapoaudio.com/3468-Audio-Technica-AT-21-styli.html","confidence":"publisher listed"},{"id":"research-stylus-tonar-398-de","kind":"stylus","brand":"Tonar","model":"398-DE","aliases":["00398-DE"],"specs":{"tip":"Elliptical"},"notes":"Alternative elliptical (AT21EL/AT21X/AT66), not original spherical","fit":[{"target":"research-cartridge-audio-technica-at-21x","level":"listed","note":"Elliptical alternative"},{"target":"research-cartridge-audio-technica-at-66","level":"listed","note":"Supplier-listed alternate tip profile"}],"source":"dacapoat21","source_url":"https://www.dacapoaudio.com/3468-Audio-Technica-AT-21-styli.html","confidence":"publisher listed"},{"id":"research-stylus-tonar-6067-ds","kind":"stylus","brand":"Tonar","model":"6067-DS","aliases":[],"specs":{"tip":"Spherical"},"notes":"Listed as compatible, attributes may differ from original","fit":[{"target":"research-cartridge-audio-technica-at-21s","level":"listed","note":"Aftermarket source; physical verification required"},{"target":"research-cartridge-audio-technica-at-66","level":"listed","note":"Aftermarket source"}],"source":"dacapoat21","source_url":"https://www.dacapoaudio.com/3468-Audio-Technica-AT-21-styli.html","confidence":"publisher listed"},{"id":"research-stylus-analogis-an0122","kind":"stylus","brand":"Analogis","model":"AN0122","aliases":[],"specs":{"tip":"Spherical"},"notes":"Supplier lists alternate fit; verify dimensions","fit":[{"target":"research-cartridge-audio-technica-at-21s","level":"listed","note":"Aftermarket source; physical verification required"},{"target":"research-cartridge-audio-technica-at-66","level":"listed","note":"Aftermarket source"}],"source":"dacapoat21","source_url":"https://www.dacapoaudio.com/3468-Audio-Technica-AT-21-styli.html","confidence":"publisher listed"},{"id":"research-stylus-tonar-729-ds","kind":"stylus","brand":"Tonar","model":"729-DS","aliases":[],"specs":{"tip":"Spherical"},"notes":"Supplier lists alternate fit; originally for AT7/AT7X","fit":[{"target":"research-cartridge-audio-technica-at-21s","level":"listed","note":"Aftermarket source; physical verification required"},{"target":"research-cartridge-audio-technica-at-66","level":"listed","note":"Aftermarket source"}],"source":"dacapoat21","source_url":"https://www.dacapoaudio.com/3468-Audio-Technica-AT-21-styli.html","confidence":"publisher listed"},{"id":"research-stylus-soundring-d507sr","kind":"stylus","brand":"Soundring","model":"D507SR","aliases":[],"specs":{"tip":"Conical / spherical"},"notes":"Supplier equivalent to Stanfield D180","fit":[{"target":"research-cartridge-audio-technica-at-21s","level":"listed","note":"Aftermarket source; physical verification required"},{"target":"research-cartridge-audio-technica-at-66","level":"listed","note":"Aftermarket source"}],"source":"stanfield180","source_url":"https://www.salinapp.com.au/stanfield-stylus-listing-all-d180","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-211e","kind":"cartridge","brand":"Audio-Technica","model":"AT-211E","aliases":[],"specs":{"tip":"Elliptical 0.4 × 0.7 mil","tracking_g":"2–3","frequency_hz":"18–22000","output_mv":4.8},"notes":"Published 1976 retail catalogue; check period/OEM datasheets for full specification. Historical published data, not measured performance.","fit":[],"source":"lafayette1976","source_url":"https://www.microscopemuseum.eu/catalogues/Lafayette_1976.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-212e","kind":"cartridge","brand":"Audio-Technica","model":"AT-212E","aliases":[],"specs":{"tip":"Elliptical 0.4 × 0.7 mil","tracking_g":"1.25–2.5","frequency_hz":"15–25000","output_mv":4.2},"notes":"Published 1976 retail catalogue; check period/OEM datasheets for full specification. Historical published data, not measured performance.","fit":[],"source":"lafayette1976","source_url":"https://www.microscopemuseum.eu/catalogues/Lafayette_1976.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-212ed","kind":"cartridge","brand":"Audio-Technica","model":"AT-212ED","aliases":[],"specs":{"tip":"Elliptical","tracking_g":"1.25–2.25","frequency_hz":"12–28000"},"notes":"Published 1976 retail catalogue; check period/OEM datasheets for full specification. Historical published data, not measured performance.","fit":[],"source":"lafayette1976","source_url":"https://www.microscopemuseum.eu/catalogues/Lafayette_1976.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-212ex","kind":"cartridge","brand":"Audio-Technica","model":"AT-212EX","aliases":[],"specs":{"tip":"Elliptical","tracking_g":"1.25–2","frequency_hz":"10–30000"},"notes":"Published 1976 retail catalogue; check period/OEM datasheets for full specification. Historical published data, not measured performance.","fit":[],"source":"lafayette1976","source_url":"https://www.microscopemuseum.eu/catalogues/Lafayette_1976.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-12s","kind":"cartridge","brand":"Audio-Technica","model":"AT-12S","aliases":[],"specs":{"tip":"Shibata","tracking_g":"1.5–2","frequency_hz":"15–45000"},"notes":"Published 1976 retail catalogue; check period/OEM datasheets for full specification. Historical published data, not measured performance.","fit":[],"source":"lafayette1976","source_url":"https://www.microscopemuseum.eu/catalogues/Lafayette_1976.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-213e","kind":"cartridge","brand":"Audio-Technica","model":"AT-213E","aliases":[],"specs":{"tip":"Nude elliptical 0.2 × 0.7 mil","tracking_g":"1–2","frequency_hz":"10–35000","output_mv":3.5},"notes":"Published 1976 retail catalogue; check period/OEM datasheets for full specification. Historical published data, not measured performance.","fit":[],"source":"lafayette1976","source_url":"https://www.microscopemuseum.eu/catalogues/Lafayette_1976.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-14sa","kind":"cartridge","brand":"Audio-Technica","model":"AT-14SA","aliases":[],"specs":{"tip":"Nude Shibata","tracking_g":"1.5–2","frequency_hz":"5–45000","output_mv":2.7},"notes":"Published 1976 retail catalogue; check period/OEM datasheets for full specification. Historical published data, not measured performance.","fit":[],"source":"lafayette1976","source_url":"https://www.microscopemuseum.eu/catalogues/Lafayette_1976.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-15sa","kind":"cartridge","brand":"Audio-Technica","model":"AT-15SA","aliases":[],"specs":{"tip":"Nude Shibata","tracking_g":"1.5–2","frequency_hz":"5–45000"},"notes":"Published 1976 retail catalogue; check period/OEM datasheets for full specification. Historical published data, not measured performance.","fit":[],"source":"lafayette1976","source_url":"https://www.microscopemuseum.eu/catalogues/Lafayette_1976.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-20-sla","kind":"cartridge","brand":"Audio-Technica","model":"AT-20-SLA","aliases":[],"specs":{"tip":"Nude Shibata","tracking_g":null,"frequency_hz":"5–50000"},"notes":"Published 1976 retail catalogue; check period/OEM datasheets for full specification. Historical published data, not measured performance.","fit":[],"source":"lafayette1976","source_url":"https://www.microscopemuseum.eu/catalogues/Lafayette_1976.pdf","confidence":"publisher listed"},{"id":"research-stylus-goldring-stylus-australia-d1008sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D1008SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d984sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D984SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d1149sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D1149SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d1091sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D1091SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d528sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D528SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d616e","kind":"stylus","brand":"Goldring Stylus Australia","model":"D616E","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d924e","kind":"stylus","brand":"Goldring Stylus Australia","model":"D924E","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d1072sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D1072SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d924sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D924SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d910sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D910SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d158sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D158SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d1130sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D1130SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d170sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D170SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d1145sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D1145SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d608sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D608SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d197sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D197SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d387sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D387SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d088sr2","kind":"stylus","brand":"Goldring Stylus Australia","model":"D088SR2","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d910e","kind":"stylus","brand":"Goldring Stylus Australia","model":"D910E","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d622sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D622SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d442sr2","kind":"stylus","brand":"Goldring Stylus Australia","model":"D442SR2","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d1008e","kind":"stylus","brand":"Goldring Stylus Australia","model":"D1008E","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d788sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D788SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d188sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D188SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d190sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D190SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-stylus-goldring-stylus-australia-d1010sr","kind":"stylus","brand":"Goldring Stylus Australia","model":"D1010SR","aliases":[],"specs":{},"notes":"Merchant listing verified on first category page. Tip shape and cartridge cross-reference NOT verified; do not infer from SR/E suffix.","fit":[],"source":"goldringau","source_url":"https://goldringstylus.com.au/product-category/styli-record-needles/","confidence":"merchant listing"},{"id":"research-cartridge-audio-technica-at-13e","kind":"cartridge","brand":"Audio-Technica","model":"AT-13E","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-ats-13","kind":"stylus","brand":"Audio-Technica","model":"ATS-13","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-13e","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2279de","kind":"stylus","brand":"EVG","model":"PM2279DE","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-13e","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-14s","kind":"cartridge","brand":"Audio-Technica","model":"AT-14S","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-ats-14","kind":"stylus","brand":"Audio-Technica","model":"ATS-14","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-14s","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2281dq","kind":"stylus","brand":"EVG","model":"PM2281DQ","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-14s","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-13ea","kind":"cartridge","brand":"Audio-Technica","model":"AT-13EA","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atn-13","kind":"stylus","brand":"Audio-Technica","model":"ATN-13","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-13ea","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2284de","kind":"stylus","brand":"EVG","model":"PM2284DE","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-13ea","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atn-14","kind":"stylus","brand":"Audio-Technica","model":"ATN-14","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-14sa","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2285dq","kind":"stylus","brand":"EVG","model":"PM2285DQ","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-14sa","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-15xe","kind":"cartridge","brand":"Audio-Technica","model":"AT-15XE","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atn-15xe","kind":"stylus","brand":"Audio-Technica","model":"ATN-15XE","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-15xe","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2287de","kind":"stylus","brand":"EVG","model":"PM2287DE","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-15xe","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atn-15","kind":"stylus","brand":"Audio-Technica","model":"ATN-15","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-15sa","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2282dq","kind":"stylus","brand":"EVG","model":"PM2282DQ","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-15sa","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-55","kind":"cartridge","brand":"Audio-Technica","model":"AT-55","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-at55-7d","kind":"stylus","brand":"Audio-Technica","model":"AT55-7D","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-55","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2305d","kind":"stylus","brand":"EVG","model":"PM2305D","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-55","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-atp-1","kind":"cartridge","brand":"Audio-Technica","model":"ATP-1","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atp-n1","kind":"stylus","brand":"Audio-Technica","model":"ATP-N1","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-atp-1","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2291d","kind":"stylus","brand":"EVG","model":"PM2291D","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-atp-1","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-atp-2","kind":"cartridge","brand":"Audio-Technica","model":"ATP-2","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atp-n2","kind":"stylus","brand":"Audio-Technica","model":"ATP-N2","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-atp-2","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2292de","kind":"stylus","brand":"EVG","model":"PM2292DE","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-atp-2","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-atp-3","kind":"cartridge","brand":"Audio-Technica","model":"ATP-3","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atp-n3","kind":"stylus","brand":"Audio-Technica","model":"ATP-N3","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-atp-3","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2293de","kind":"stylus","brand":"EVG","model":"PM2293DE","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-atp-3","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-30","kind":"cartridge","brand":"Audio-Technica","model":"AT-30","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atn-30","kind":"stylus","brand":"Audio-Technica","model":"ATN-30","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-30","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2324d","kind":"stylus","brand":"EVG","model":"PM2324D","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-30","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-70","kind":"cartridge","brand":"Audio-Technica","model":"AT-70","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atn-70","kind":"stylus","brand":"Audio-Technica","model":"ATN-70","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-70","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2294d","kind":"stylus","brand":"EVG","model":"PM2294D","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-70","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-71","kind":"cartridge","brand":"Audio-Technica","model":"AT-71","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atn-71","kind":"stylus","brand":"Audio-Technica","model":"ATN-71","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-71","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2295d","kind":"stylus","brand":"EVG","model":"PM2295D","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-71","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-71e","kind":"cartridge","brand":"Audio-Technica","model":"AT-71E","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atn-71e","kind":"stylus","brand":"Audio-Technica","model":"ATN-71E","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-71e","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2296de","kind":"stylus","brand":"EVG","model":"PM2296DE","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-71e","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-105","kind":"cartridge","brand":"Audio-Technica","model":"AT-105","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atn-105","kind":"stylus","brand":"Audio-Technica","model":"ATN-105","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-105","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2299d","kind":"stylus","brand":"EVG","model":"PM2299D","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-105","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-110e","kind":"cartridge","brand":"Audio-Technica","model":"AT-110E","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atn-110e","kind":"stylus","brand":"Audio-Technica","model":"ATN-110E","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-110e","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2300de","kind":"stylus","brand":"EVG","model":"PM2300DE","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-110e","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-103","kind":"cartridge","brand":"Audio-Technica","model":"AT-103","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atn-103","kind":"stylus","brand":"Audio-Technica","model":"ATN-103","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-103","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2313d","kind":"stylus","brand":"EVG","model":"PM2313D","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-103","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-cartridge-audio-technica-at-120e","kind":"cartridge","brand":"Audio-Technica","model":"AT-120E","aliases":[],"specs":{},"notes":"EVG OEM needle cross-reference record; specs not asserted.","fit":[],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-audio-technica-atn-120e","kind":"stylus","brand":"Audio-Technica","model":"ATN-120E","aliases":[],"specs":{},"notes":"Russell EVG cross-reference; check exact original cartridge subvariant.","fit":[{"target":"research-cartridge-audio-technica-at-120e","level":"listed","note":"EVG OEM original-stylus lookup"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"},{"id":"research-stylus-evg-pm2301de","kind":"stylus","brand":"EVG","model":"PM2301DE","aliases":[],"specs":{},"notes":"EVG replacement needle code, supplier-listed OEM equivalent.","fit":[{"target":"research-cartridge-audio-technica-at-120e","level":"listed","note":"Russell Industries table"}],"source":"russellevg","source_url":"https://www.russellind.com/client/download/Xreference-small.pdf","confidence":"publisher listed"}]);

// TONEARM RESEARCH 2026-11-24
// Append source-linked tonearms without replacing catalogue records or adding inferred fitments.

(()=>{
  window.ATLAS_SOURCES=window.ATLAS_SOURCES.concat([
  {
    "id": "tonearms-rega",
    "name": "Rega tonearm product specifications",
    "type": "Manufacturer technical reference",
    "url": "https://www.rega.co.uk/tonearms",
    "notes": "Selected tonearm specifications checked on 24 November 2026. Record links identify exact product pages or manuals; coverage is not exhaustive."
  },
  {
    "id": "tonearms-project-evo",
    "name": "Pro-Ject EVO tonearm technical specifications",
    "type": "Manufacturer technical reference",
    "url": "https://www.project-audio.com/en/tonearms/",
    "notes": "Selected tonearm specifications checked on 24 November 2026. Record links identify exact product pages or manuals; coverage is not exhaustive."
  },
  {
    "id": "tonearms-kuzma",
    "name": "Kuzma tonearm comparison and technical documents",
    "type": "Manufacturer technical reference",
    "url": "https://www.kuzma.si/tonearms",
    "notes": "Selected tonearm specifications checked on 24 November 2026. Record links identify exact product pages or manuals; coverage is not exhaustive."
  },
  {
    "id": "tonearms-ortofon-reference",
    "name": "Ortofon Reference tonearm user guide",
    "type": "Manufacturer technical reference",
    "url": "https://ortofon.us/cdn/shop/files/Userguide_Tonearm_AS-212R_AS-309R.pdf?v=16206892059160213752",
    "notes": "Selected tonearm specifications checked on 24 November 2026. Record links identify exact product pages or manuals; coverage is not exhaustive."
  },
  {
    "id": "tonearms-clearaudio",
    "name": "Clearaudio tonearm technical specifications",
    "type": "Manufacturer technical reference",
    "url": "https://www.clearaudio.de/en/",
    "notes": "Selected tonearm specifications checked on 24 November 2026. Record links identify exact product pages or manuals; coverage is not exhaustive."
  },
  {
    "id": "tonearms-shure-1980",
    "name": "Kessler/Pisha: Tonearm Geometry and Setup (Audio, January 1980), hosted by Shure",
    "type": "Historical technical publication",
    "url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "notes": "Selected tonearm specifications checked on 24 November 2026. Record links identify exact product pages or manuals; coverage is not exhaustive."
  },
  {
    "id": "tonearms-acoustic-signature",
    "name": "Acoustic Signature NEO tonearm specifications",
    "type": "Manufacturer technical reference",
    "url": "https://www.acoustic-signature.com/products/tonearms/",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-reed",
    "name": "Reed tonearm geometry and armwand specifications",
    "type": "Manufacturer technical reference",
    "url": "https://www.reed.lt/tonearm/",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-sorane",
    "name": "Sorane / IT Industry manufacturer manuals and brochure via Youtek",
    "type": "Manufacturer technical reference",
    "url": "https://youtek.jp/sorane.html",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-jelco-750",
    "name": "Jelco SA-750 manufacturer instruction sheet (public copy via BellDream)",
    "type": "Manufacturer manual (public mirror)",
    "url": "https://www.belldream.jp/products/images/SA-750_manual.pdf",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-sme",
    "name": "SME official tonearm manuals and specifications",
    "type": "Manufacturer technical reference",
    "url": "https://sme.co.uk/service/manuals/",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-origin-live-legacy",
    "name": "Origin Live published legacy tonearm comparison charts",
    "type": "Manufacturer technical reference",
    "url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-dynavector",
    "name": "Dynavector tonearm manufacturer technical documents",
    "type": "Manufacturer technical reference",
    "url": "https://www.dynavector.com/audio/507mk2.php",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-technics-current",
    "name": "Technics factory tonearm specifications and operating instructions",
    "type": "Manufacturer technical reference",
    "url": "https://www.technics.com/",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-audio-technica",
    "name": "Audio-Technica factory tonearm user manuals",
    "type": "Manufacturer technical reference",
    "url": "https://docs.audio-technica.com/",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-schick",
    "name": "Thomas Schick manufacturer tonearm descriptions",
    "type": "Manufacturer technical reference",
    "url": "https://thomas-schick.com/en/produkte/12-schick-arm",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-emt",
    "name": "EMT PRO and HI tonearm manufacturer manuals",
    "type": "Manufacturer technical reference",
    "url": "https://emt-tontechnik.ch/tonearm.html",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-korf",
    "name": "Korf Audio tonearm technical specifications",
    "type": "Manufacturer technical reference",
    "url": "https://korfaudio.com/",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-roksan",
    "name": "Roksan heritage tonearm specifications",
    "type": "Manufacturer technical reference",
    "url": "https://www.roksan.com/en/product-ranges/roksan-heritage/nima-tonearm-2003/",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-thorens",
    "name": "Thorens tonearm technical manuals and product data",
    "type": "Manufacturer technical reference",
    "url": "https://www.thorens.com/en/products/thorens-tonearm-tp-92.html",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-graham",
    "name": "Graham Engineering Phantom manufacturer technical specifications",
    "type": "Manufacturer technical reference",
    "url": "https://graham-engineering.com/products/tonearms/phantom-iii/",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-glanz",
    "name": "GLANZLAB manufacturer tonearm specification tables",
    "type": "Manufacturer technical reference",
    "url": "https://glanz1.com/e/tonearm/btype.html",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  },
  {
    "id": "tonearms-linn-archive",
    "name": "Linn historical tonearm product information sheets",
    "type": "Manufacturer technical reference",
    "url": "https://docs.linn.co.uk/",
    "notes": "Selected tonearm technical data checked 24 November 2026; not complete catalogue ingestion. Exact page/manual links are retained per record."
  }
]);

  // Length, mass basis and historical editions stay separate; unknown inputs remain absent.

  window.ATLAS_RECORDS=window.ATLAS_RECORDS.concat([
  {
    "id": "research-tonearm-rega-rb220",
    "kind": "tonearm",
    "brand": "Rega",
    "model": "RB220",
    "aliases": [],
    "specs": {
      "effective_mass_g": 11,
      "effective_length_mm": 236.5,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 14.5,
      "offset_angle_deg": 21.55,
      "arm_tube_material": "Aluminium",
      "armboard_mount": "Rega three-point"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-rega",
    "source_url": "https://www.rega.co.uk/products/rb220",
    "confidence": "manufacturer published",
    "notes": "Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-rega-rb330",
    "kind": "tonearm",
    "brand": "Rega",
    "model": "RB330",
    "aliases": [],
    "specs": {
      "effective_mass_g": 11,
      "effective_length_mm": 236.5,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 14.5,
      "offset_angle_deg": 21.55,
      "arm_tube_material": "Aluminium",
      "armboard_mount": "Rega three-point"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-rega",
    "source_url": "https://www.rega.co.uk/products/rb330",
    "confidence": "manufacturer published",
    "notes": "Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-rega-rb880",
    "kind": "tonearm",
    "brand": "Rega",
    "model": "RB880",
    "aliases": [],
    "specs": {
      "effective_mass_g": 11,
      "effective_length_mm": 236.5,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 14.5,
      "offset_angle_deg": 21.55,
      "arm_tube_material": "Aluminium",
      "armboard_mount": "Rega three-point"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-rega",
    "source_url": "https://www.rega.co.uk/products/rb880",
    "confidence": "manufacturer published",
    "notes": "Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-rega-rb3000",
    "kind": "tonearm",
    "brand": "Rega",
    "model": "RB3000",
    "aliases": [],
    "specs": {
      "effective_mass_g": 11,
      "effective_length_mm": 236.5,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 14.5,
      "offset_angle_deg": 21.55,
      "arm_tube_material": "Aluminium",
      "armboard_mount": "Rega three-point"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-rega",
    "source_url": "https://www.rega.co.uk/products/rb3000",
    "confidence": "manufacturer published",
    "notes": "Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-rega-rb-titanium",
    "kind": "tonearm",
    "brand": "Rega",
    "model": "RB Titanium",
    "aliases": [],
    "specs": {
      "arm_tube_material": "Hand-polished aluminium",
      "bearing_housing": "Titanium vertical housing and spindle",
      "counterweight_material": "Tungsten",
      "signal_connection": "RCA"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-rega",
    "source_url": "https://www.rega.co.uk/products/rb-titanium",
    "confidence": "manufacturer published",
    "notes": "Technical construction verified on maker page; geometry/effective mass not transcribed from reseller listings. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-pro-ject-evo-9-cc",
    "kind": "tonearm",
    "brand": "Pro-Ject",
    "model": "EVO 9 CC",
    "aliases": [
      "EVO 9 CC Black",
      "EVO 9 CC HG"
    ],
    "specs": {
      "effective_length_mm": 230,
      "pivot_to_spindle_mm": 212,
      "overhang_mm": 18,
      "offset_angle_deg": 24,
      "effective_mass_g": 8,
      "cartridge_weight_range_g": "7–14",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "arm_tube_material": "Carbon fibre",
      "bearing_type": "Four-point cardanic",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Integrated"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-project-evo",
    "source_url": "https://www.project-audio.com/en/product/evo-cc-tonearms/",
    "confidence": "manufacturer published",
    "notes": "Black/HG cosmetic finishes grouped; lengths and material/bearing families are separate models. Published null-point rows are not copied because they require further geometry verification. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-pro-ject-evo-10-cc",
    "kind": "tonearm",
    "brand": "Pro-Ject",
    "model": "EVO 10 CC",
    "aliases": [
      "EVO 10 CC Black",
      "EVO 10 CC HG"
    ],
    "specs": {
      "effective_length_mm": 254,
      "pivot_to_spindle_mm": 238,
      "overhang_mm": 16,
      "offset_angle_deg": 21.4,
      "effective_mass_g": 8.5,
      "cartridge_weight_range_g": "6–14",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "arm_tube_material": "Carbon fibre",
      "bearing_type": "Four-point cardanic",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Integrated"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-project-evo",
    "source_url": "https://www.project-audio.com/en/product/evo-cc-tonearms/",
    "confidence": "manufacturer published",
    "notes": "Black/HG cosmetic finishes grouped; lengths and material/bearing families are separate models. Published null-point rows are not copied because they require further geometry verification. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-pro-ject-evo-12-cc",
    "kind": "tonearm",
    "brand": "Pro-Ject",
    "model": "EVO 12 CC",
    "aliases": [
      "EVO 12 CC Black",
      "EVO 12 CC HG"
    ],
    "specs": {
      "effective_length_mm": 304.8,
      "pivot_to_spindle_mm": 291.6,
      "overhang_mm": 13.2,
      "offset_angle_deg": 18,
      "effective_mass_g": 10.5,
      "cartridge_weight_range_g": "6–15",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "arm_tube_material": "Carbon fibre",
      "bearing_type": "Four-point cardanic",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Integrated"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-project-evo",
    "source_url": "https://www.project-audio.com/en/product/evo-cc-tonearms/",
    "confidence": "manufacturer published",
    "notes": "Black/HG cosmetic finishes grouped; lengths and material/bearing families are separate models. Published null-point rows are not copied because they require further geometry verification. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-pro-ject-evo-9-ca-premium",
    "kind": "tonearm",
    "brand": "Pro-Ject",
    "model": "EVO 9 CA Premium",
    "aliases": [
      "EVO 9 CA Premium Black",
      "EVO 9 CA Premium HG"
    ],
    "specs": {
      "effective_length_mm": 230,
      "pivot_to_spindle_mm": 212,
      "overhang_mm": 18,
      "offset_angle_deg": 24,
      "effective_mass_g": 15.5,
      "cartridge_weight_range_g": "7–18",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "arm_tube_material": "Carbon/aluminium sandwich",
      "bearing_type": "Four-point cardanic",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Integrated"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-project-evo",
    "source_url": "https://www.project-audio.com/en/product/evo-ca-premium-tonearms/",
    "confidence": "manufacturer published",
    "notes": "Black/HG cosmetic finishes grouped; lengths and material/bearing families are separate models. Published null-point rows are not copied because they require further geometry verification. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-pro-ject-evo-10-ca-premium",
    "kind": "tonearm",
    "brand": "Pro-Ject",
    "model": "EVO 10 CA Premium",
    "aliases": [
      "EVO 10 CA Premium Black",
      "EVO 10 CA Premium HG"
    ],
    "specs": {
      "effective_length_mm": 254,
      "pivot_to_spindle_mm": 238,
      "overhang_mm": 16,
      "offset_angle_deg": 21.4,
      "effective_mass_g": 16.6,
      "cartridge_weight_range_g": "5–18",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "arm_tube_material": "Carbon/aluminium sandwich",
      "bearing_type": "Four-point cardanic",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Integrated"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-project-evo",
    "source_url": "https://www.project-audio.com/en/product/evo-ca-premium-tonearms/",
    "confidence": "manufacturer published",
    "notes": "Black/HG cosmetic finishes grouped; lengths and material/bearing families are separate models. Published null-point rows are not copied because they require further geometry verification. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-pro-ject-evo-12-ca-premium",
    "kind": "tonearm",
    "brand": "Pro-Ject",
    "model": "EVO 12 CA Premium",
    "aliases": [
      "EVO 12 CA Premium Black",
      "EVO 12 CA Premium HG"
    ],
    "specs": {
      "effective_length_mm": 304.8,
      "pivot_to_spindle_mm": 291.6,
      "overhang_mm": 13.2,
      "offset_angle_deg": 18,
      "effective_mass_g": 20.4,
      "cartridge_weight_range_g": "7–20",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "arm_tube_material": "Carbon/aluminium sandwich",
      "bearing_type": "Four-point cardanic",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Integrated"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-project-evo",
    "source_url": "https://www.project-audio.com/en/product/evo-ca-premium-tonearms/",
    "confidence": "manufacturer published",
    "notes": "Black/HG cosmetic finishes grouped; lengths and material/bearing families are separate models. Published null-point rows are not copied because they require further geometry verification. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-pro-ject-evo-9-as",
    "kind": "tonearm",
    "brand": "Pro-Ject",
    "model": "EVO 9 AS",
    "aliases": [
      "EVO 9 AS Black",
      "EVO 9 AS HG"
    ],
    "specs": {
      "effective_length_mm": 230,
      "pivot_to_spindle_mm": 212,
      "overhang_mm": 18,
      "offset_angle_deg": 24,
      "effective_mass_g": 24.2,
      "cartridge_weight_range_g": "6.5–16",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "arm_tube_material": "Aluminium",
      "bearing_type": "Four-point cardanic",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "effective_mass_without_headshell_g": 10.6,
      "effective_mass_basis": "With manufacturer headshell; separate bare-arm mass is also quoted",
      "headshell": "Removable SME-type bayonet"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-project-evo",
    "source_url": "https://www.project-audio.com/en/product/evo-as-tonearms/",
    "confidence": "manufacturer published",
    "notes": "Black/HG cosmetic finishes grouped; lengths and material/bearing families are separate models. Published null-point rows are not copied because they require further geometry verification. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-pro-ject-evo-10-as",
    "kind": "tonearm",
    "brand": "Pro-Ject",
    "model": "EVO 10 AS",
    "aliases": [
      "EVO 10 AS Black",
      "EVO 10 AS HG"
    ],
    "specs": {
      "effective_length_mm": 254,
      "pivot_to_spindle_mm": 238,
      "overhang_mm": 16,
      "offset_angle_deg": 21.4,
      "effective_mass_g": 25,
      "cartridge_weight_range_g": "6.5–18",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "arm_tube_material": "Aluminium",
      "bearing_type": "Four-point cardanic",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "effective_mass_without_headshell_g": 11.7,
      "effective_mass_basis": "With manufacturer headshell; separate bare-arm mass is also quoted",
      "headshell": "Removable SME-type bayonet"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-project-evo",
    "source_url": "https://www.project-audio.com/en/product/evo-as-tonearms/",
    "confidence": "manufacturer published",
    "notes": "Black/HG cosmetic finishes grouped; lengths and material/bearing families are separate models. Published null-point rows are not copied because they require further geometry verification. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-pro-ject-evo-12-as",
    "kind": "tonearm",
    "brand": "Pro-Ject",
    "model": "EVO 12 AS",
    "aliases": [
      "EVO 12 AS Black",
      "EVO 12 AS HG"
    ],
    "specs": {
      "effective_length_mm": 304.8,
      "pivot_to_spindle_mm": 291.6,
      "overhang_mm": 13.2,
      "offset_angle_deg": 18,
      "effective_mass_g": 28.1,
      "cartridge_weight_range_g": "7–22",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "arm_tube_material": "Aluminium",
      "bearing_type": "Four-point cardanic",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "effective_mass_without_headshell_g": 14.5,
      "effective_mass_basis": "With manufacturer headshell; separate bare-arm mass is also quoted",
      "headshell": "Removable SME-type bayonet"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-project-evo",
    "source_url": "https://www.project-audio.com/en/product/evo-as-tonearms/",
    "confidence": "manufacturer published",
    "notes": "Black/HG cosmetic finishes grouped; lengths and material/bearing families are separate models. Published null-point rows are not copied because they require further geometry verification. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-pro-ject-evo-9-as-premium",
    "kind": "tonearm",
    "brand": "Pro-Ject",
    "model": "EVO 9 AS Premium",
    "aliases": [
      "EVO 9 AS Premium Black",
      "EVO 9 AS Premium HG"
    ],
    "specs": {
      "effective_length_mm": 230,
      "pivot_to_spindle_mm": 212,
      "overhang_mm": 18,
      "offset_angle_deg": 24,
      "effective_mass_g": 24.2,
      "cartridge_weight_range_g": "6.5–16",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "arm_tube_material": "Aluminium",
      "bearing_type": "Four-point cardanic",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "effective_mass_without_headshell_g": 10.6,
      "effective_mass_basis": "With manufacturer headshell; separate bare-arm mass is also quoted",
      "headshell": "Removable SME-type bayonet"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-project-evo",
    "source_url": "https://www.project-audio.com/en/product/evo-as-premium-tonearms/",
    "confidence": "manufacturer published",
    "notes": "Black/HG cosmetic finishes grouped; lengths and material/bearing families are separate models. Published null-point rows are not copied because they require further geometry verification. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-pro-ject-evo-10-as-premium",
    "kind": "tonearm",
    "brand": "Pro-Ject",
    "model": "EVO 10 AS Premium",
    "aliases": [
      "EVO 10 AS Premium Black",
      "EVO 10 AS Premium HG"
    ],
    "specs": {
      "effective_length_mm": 254,
      "pivot_to_spindle_mm": 238,
      "overhang_mm": 16,
      "offset_angle_deg": 21.4,
      "effective_mass_g": 25,
      "cartridge_weight_range_g": "6.5–18",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "arm_tube_material": "Aluminium",
      "bearing_type": "Four-point cardanic",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "effective_mass_without_headshell_g": 11.7,
      "effective_mass_basis": "With manufacturer headshell; separate bare-arm mass is also quoted",
      "headshell": "Removable SME-type bayonet"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-project-evo",
    "source_url": "https://www.project-audio.com/en/product/evo-as-premium-tonearms/",
    "confidence": "manufacturer published",
    "notes": "Black/HG cosmetic finishes grouped; lengths and material/bearing families are separate models. Published null-point rows are not copied because they require further geometry verification. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-pro-ject-evo-12-as-premium",
    "kind": "tonearm",
    "brand": "Pro-Ject",
    "model": "EVO 12 AS Premium",
    "aliases": [
      "EVO 12 AS Premium Black",
      "EVO 12 AS Premium HG"
    ],
    "specs": {
      "effective_length_mm": 304.8,
      "pivot_to_spindle_mm": 291.6,
      "overhang_mm": 13.2,
      "offset_angle_deg": 18,
      "effective_mass_g": 28.1,
      "cartridge_weight_range_g": "7–22",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "arm_tube_material": "Aluminium",
      "bearing_type": "Four-point cardanic",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "effective_mass_without_headshell_g": 14.5,
      "effective_mass_basis": "With manufacturer headshell; separate bare-arm mass is also quoted",
      "headshell": "Removable SME-type bayonet"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-project-evo",
    "source_url": "https://www.project-audio.com/en/product/evo-as-premium-tonearms/",
    "confidence": "manufacturer published",
    "notes": "Black/HG cosmetic finishes grouped; lengths and material/bearing families are separate models. Published null-point rows are not copied because they require further geometry verification. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-stogi-s",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "Stogi S",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "armboard_mount_distance_mm": 212,
      "pivot_to_spindle_mm": 212,
      "effective_mass_g": 11,
      "offset_angle_deg": 23,
      "bearing_type": "Unipivot",
      "cartridge_weight_max_g": 15,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "armboard_mount": "Kuzma (check model-specific mounting drawing)"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/tonearms",
    "confidence": "manufacturer published",
    "notes": "Use the live comparison model column. Armboard mounting distance must not be substituted for pivot-to-spindle distance; figures may vary with revision. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-stogi-s-12",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "Stogi S 12",
    "aliases": [],
    "specs": {
      "effective_length_mm": 305,
      "armboard_mount_distance_mm": 291,
      "pivot_to_spindle_mm": 291,
      "effective_mass_g": 12,
      "offset_angle_deg": 17.8,
      "bearing_type": "Unipivot",
      "cartridge_weight_max_g": 20,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "armboard_mount": "Kuzma (check model-specific mounting drawing)"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/tonearms",
    "confidence": "manufacturer published",
    "notes": "Use the live comparison model column. Armboard mounting distance must not be substituted for pivot-to-spindle distance; figures may vary with revision. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-stogi-s-12-vta",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "Stogi S 12 VTA",
    "aliases": [],
    "specs": {
      "effective_length_mm": 305,
      "armboard_mount_distance_mm": 212,
      "pivot_to_spindle_mm": 291,
      "effective_mass_g": 12,
      "offset_angle_deg": 17.8,
      "bearing_type": "Unipivot",
      "cartridge_weight_max_g": 20,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "armboard_mount": "Kuzma (check model-specific mounting drawing)"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/tonearms",
    "confidence": "manufacturer published",
    "notes": "Use the live comparison model column. Armboard mounting distance must not be substituted for pivot-to-spindle distance; figures may vary with revision. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-stogi",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "Stogi",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "armboard_mount_distance_mm": 212,
      "pivot_to_spindle_mm": 212,
      "effective_mass_g": 12,
      "offset_angle_deg": 23,
      "bearing_type": "Ball race",
      "cartridge_weight_max_g": 15,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "armboard_mount": "Kuzma (check model-specific mounting drawing)"
    },
    "fit": [],
    "claims": [
      {
        "type": "Historical manufacturer specification",
        "value": "2011 Stogi sheet gives 230 mm effective length and 13 g effective mass, versus 229 mm / 12 g on the current comparison. Verify revision.",
        "source": "Kuzma 2011 Stogi technical sheet",
        "url": "https://www.kuzma.si/media/uploads/files/KUZMA%20Stogi%20tonearm%202011.pdf"
      }
    ],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/tonearms",
    "confidence": "manufacturer published",
    "notes": "Use the live comparison model column. Armboard mounting distance must not be substituted for pivot-to-spindle distance; figures may vary with revision. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-stogi-reference",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "Stogi Reference",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "armboard_mount_distance_mm": 212,
      "pivot_to_spindle_mm": 212,
      "effective_mass_g": 12,
      "offset_angle_deg": 23,
      "bearing_type": "Ball race",
      "cartridge_weight_max_g": 15,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "armboard_mount": "Kuzma (check model-specific mounting drawing)"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer comparison discrepancy",
        "value": "Older indexed comparison states 13 g; live comparison gives 12 g. Verify exact revision before matching.",
        "source": "Kuzma 2022 catalogue",
        "url": "https://www.kuzma.si/media/uploads/files/KUZMA%20CATALOGUE%20KC%202022.pdf"
      }
    ],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/tonearms",
    "confidence": "manufacturer published",
    "notes": "Use the live comparison model column. Armboard mounting distance must not be substituted for pivot-to-spindle distance; figures may vary with revision. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-stogi-reference-313",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "Stogi Reference 313",
    "aliases": [],
    "specs": {
      "effective_length_mm": 313,
      "armboard_mount_distance_mm": 300,
      "pivot_to_spindle_mm": 300,
      "effective_mass_g": 13,
      "offset_angle_deg": 17.4,
      "bearing_type": "Ball race",
      "cartridge_weight_max_g": 15,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "armboard_mount": "Kuzma (check model-specific mounting drawing)"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/tonearms",
    "confidence": "manufacturer published",
    "notes": "Use the live comparison model column. Armboard mounting distance must not be substituted for pivot-to-spindle distance; figures may vary with revision. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-stogi-reference-313-vta",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "Stogi Reference 313 VTA",
    "aliases": [],
    "specs": {
      "effective_length_mm": 313,
      "armboard_mount_distance_mm": 212,
      "pivot_to_spindle_mm": 300,
      "effective_mass_g": 13,
      "offset_angle_deg": 17.4,
      "bearing_type": "Ceramic ball race",
      "cartridge_weight_max_g": 15,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "armboard_mount": "Kuzma (check model-specific mounting drawing)"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/tonearms",
    "confidence": "manufacturer published",
    "notes": "Use the live comparison model column. Armboard mounting distance must not be substituted for pivot-to-spindle distance; figures may vary with revision. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-4point",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "4Point",
    "aliases": [],
    "specs": {
      "effective_length_mm": 280,
      "armboard_mount_distance_mm": 212,
      "pivot_to_spindle_mm": 264,
      "effective_mass_g": 18,
      "offset_angle_deg": 19.5,
      "bearing_type": "Four-point",
      "cartridge_weight_max_g": 35,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "armboard_mount": "Kuzma (check model-specific mounting drawing)"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/tonearms",
    "confidence": "manufacturer published",
    "notes": "Use the live comparison model column. Armboard mounting distance must not be substituted for pivot-to-spindle distance; figures may vary with revision. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-4point-9",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "4Point 9",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "armboard_mount_distance_mm": 212,
      "pivot_to_spindle_mm": 212,
      "effective_mass_g": 13,
      "offset_angle_deg": 23,
      "bearing_type": "Four-point",
      "cartridge_weight_max_g": 35,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "armboard_mount": "Kuzma (check model-specific mounting drawing)"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/tonearms",
    "confidence": "manufacturer published",
    "notes": "Use the live comparison model column. Armboard mounting distance must not be substituted for pivot-to-spindle distance; figures may vary with revision. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-4point-14",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "4Point 14",
    "aliases": [],
    "specs": {
      "effective_length_mm": 356,
      "armboard_mount_distance_mm": 291,
      "pivot_to_spindle_mm": 340,
      "effective_mass_g": 19,
      "offset_angle_deg": 15.35,
      "bearing_type": "Four-point",
      "cartridge_weight_max_g": 25,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "armboard_mount": "Kuzma (check model-specific mounting drawing)",
      "geometry_notes": "340 mm spindle-to-bearing; maker also lists 338 mm for Stabi M. Armboard mounting distance is a different dimension."
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/tonearms",
    "confidence": "manufacturer published",
    "notes": "Use the live comparison model column. Armboard mounting distance must not be substituted for pivot-to-spindle distance; figures may vary with revision. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-safir-9",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "Safir 9",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "armboard_mount_distance_mm": 212,
      "pivot_to_spindle_mm": 212,
      "effective_mass_g": 60,
      "offset_angle_deg": 23,
      "bearing_type": "Four-point",
      "cartridge_weight_max_g": 25,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "armboard_mount": "Kuzma (check model-specific mounting drawing)"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/tonearms",
    "confidence": "manufacturer published",
    "notes": "Use the live comparison model column. Armboard mounting distance must not be substituted for pivot-to-spindle distance; figures may vary with revision. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-safir-12",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "Safir 12",
    "aliases": [],
    "specs": {
      "effective_length_mm": 304.8,
      "armboard_mount_distance_mm": 291,
      "effective_mass_g": 60,
      "offset_angle_deg": 17.8,
      "cartridge_weight_max_g": 25,
      "arm_tube_material": "Sapphire",
      "bearing_type": "Four-point"
    },
    "fit": [],
    "claims": [
      {
        "type": "Ambiguous manufacturer geometry",
        "value": "Summary: effective length 304.8 mm; arm mount 291 mm; spindle-to-horizontal-bearing 304.8 mm. Verify mounting manual.",
        "source": "Kuzma comparison",
        "url": "https://www.kuzma.si/tonearms"
      }
    ],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/tonearms",
    "confidence": "manufacturer published",
    "notes": "The live summary repeats 304.8 mm for spindle-to-horizontal-bearing distance. That ambiguous geometry is retained as a claim rather than an assumed mounting dimension. Nominal manufacturer effective mass; actual headshell/counterweight configuration can change it. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-kuzma-air-line",
    "kind": "tonearm",
    "brand": "Kuzma",
    "model": "Air Line",
    "aliases": [],
    "specs": {
      "effective_length_mm": 184,
      "effective_mass_vertical_g": 13,
      "effective_mass_horizontal_g": 80,
      "bearing_type": "Air bearing; tangential",
      "armboard_mount_distance_mm": 212,
      "air_pressure_bar": 4,
      "air_consumption_l_min": 4
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer comparison",
        "value": "Comparison/catalogue quotes vertical 13 g and horizontal 80 g. Verify revision and air supply.",
        "source": "Kuzma tonearm comparison",
        "url": "https://www.kuzma.si/tonearms"
      }
    ],
    "source": "tonearms-kuzma",
    "source_url": "https://www.kuzma.si/media/uploads/files/KUZMA%20Air%20Line%20tonearm%202011.pdf",
    "confidence": "manufacturer published",
    "notes": "Vertical mass is from the 2011 maker sheet; horizontal mass is from the maker comparison/catalogue. The single-axis calculator cannot describe both modes; mass is not auto-loaded. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-ortofon-as-212r",
    "kind": "tonearm",
    "brand": "Ortofon",
    "model": "AS-212R",
    "aliases": [],
    "specs": {
      "effective_length_mm": 232,
      "pivot_to_spindle_mm": 214,
      "overhang_mm": 18,
      "offset_angle_deg": 23.75,
      "effective_mass_without_headshell_g": 7,
      "cartridge_headshell_weight_range_g": "18–26 standard counterweight; 26–38 heavy counterweight",
      "headshell": "Universal connector; headshell not included",
      "arm_tube_material": "Aluminium alloy",
      "armboard_hole_diameter_mm": 22,
      "vta_adjustment": "Yes"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-ortofon-reference",
    "source_url": "https://ortofon.us/cdn/shop/files/Userguide_Tonearm_AS-212R_AS-309R.pdf?v=16206892059160213752",
    "confidence": "manufacturer published",
    "notes": "Maker quotes nominal mass with no headshell supplied. Do not use the bare-arm figure as the complete installed effective mass. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; printed 7)"
  },
  {
    "id": "research-tonearm-ortofon-as-309r",
    "kind": "tonearm",
    "brand": "Ortofon",
    "model": "AS-309R",
    "aliases": [],
    "specs": {
      "effective_length_mm": 323.5,
      "pivot_to_spindle_mm": 311,
      "overhang_mm": 12.5,
      "offset_angle_deg": 16.75,
      "effective_mass_without_headshell_g": 11,
      "cartridge_headshell_weight_range_g": "18–26 standard counterweight; 26–38 heavy counterweight",
      "headshell": "Universal connector; headshell not included",
      "arm_tube_material": "Aluminium alloy",
      "armboard_hole_diameter_mm": 22,
      "vta_adjustment": "Yes"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-ortofon-reference",
    "source_url": "https://ortofon.us/cdn/shop/files/Userguide_Tonearm_AS-212R_AS-309R.pdf?v=16206892059160213752",
    "confidence": "manufacturer published",
    "notes": "Maker quotes nominal mass with no headshell supplied. Do not use the bare-arm figure as the complete installed effective mass. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "9 (PDF page; printed 10)"
  },
  {
    "id": "research-tonearm-clearaudio-tracer",
    "kind": "tonearm",
    "brand": "Clearaudio",
    "model": "Tracer",
    "aliases": [],
    "specs": {
      "effective_length_mm": 239.12,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.12,
      "offset_angle_deg": 25,
      "cartridge_weight_range_g": "3.5–17",
      "total_arm_weight_g": 500,
      "arm_tube_material": "Carbon fibre"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-clearaudio",
    "source_url": "https://www.clearaudio.de/en/produkt-tonarm-tracer/",
    "confidence": "manufacturer published",
    "notes": "Quoted weight is total assembly weight including counterweight, not resonance effective mass. Effective mass not published in this source. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-clearaudio-profiler",
    "kind": "tonearm",
    "brand": "Clearaudio",
    "model": "Profiler",
    "aliases": [],
    "specs": {
      "effective_length_mm": 239.58,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.58,
      "offset_angle_deg": 24.5,
      "cartridge_weight_range_g": "3.5–17",
      "total_arm_weight_g": 510,
      "arm_tube_material": "Aluminium"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-clearaudio",
    "source_url": "https://www.clearaudio.de/en/produkt-tonarm-profiler/",
    "confidence": "manufacturer published",
    "notes": "Quoted weight is total assembly weight including counterweight, not resonance effective mass. Effective mass not published in this source. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-clearaudio-satisfy-kardan-aluminium",
    "kind": "tonearm",
    "brand": "Clearaudio",
    "model": "Satisfy Kardan Aluminium",
    "aliases": [],
    "specs": {
      "effective_length_mm": 239.12,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.12,
      "offset_angle_deg": 24.02,
      "cartridge_weight_range_g": "2.5–17",
      "total_arm_weight_g": 490,
      "arm_tube_material": "Aluminium"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-clearaudio",
    "source_url": "https://www.clearaudio.de/en/produkt-tonarm-satisfy-kardan/",
    "confidence": "manufacturer published",
    "notes": "Quoted weight is total assembly weight including counterweight, not resonance effective mass. Effective mass not published in this source. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-clearaudio-satisfy-kardan-signature",
    "kind": "tonearm",
    "brand": "Clearaudio",
    "model": "Satisfy Kardan Signature",
    "aliases": [],
    "specs": {
      "effective_length_mm": 239.12,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.12,
      "offset_angle_deg": 24.02,
      "cartridge_weight_range_g": "2.5–17",
      "total_arm_weight_g": 490,
      "arm_tube_material": "Carbon fibre"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-clearaudio",
    "source_url": "https://www.clearaudio.de/en/produkt-tonarm-satisfy-kardan/",
    "confidence": "manufacturer published",
    "notes": "Quoted weight is total assembly weight including counterweight, not resonance effective mass. Effective mass not published in this source. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-clearaudio-universal-9-inch",
    "kind": "tonearm",
    "brand": "Clearaudio",
    "model": "Universal 9 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 239,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17,
      "offset_angle_deg": 24.89,
      "cartridge_weight_range_g": "2.9–24.8",
      "total_arm_weight_g": 745,
      "arm_tube_material": "Carbon fibre",
      "bearing_type": "Ball bearings"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-clearaudio",
    "source_url": "https://www.clearaudio.org/en/products/tonearms-universal.php",
    "confidence": "manufacturer published",
    "notes": "Total weight includes counterweight and is not an effective mass. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-clearaudio-universal-12-inch",
    "kind": "tonearm",
    "brand": "Clearaudio",
    "model": "Universal 12 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 308.01,
      "pivot_to_spindle_mm": 295,
      "overhang_mm": 13.01,
      "offset_angle_deg": 18.85,
      "cartridge_weight_range_g": "2.9–21",
      "total_arm_weight_g": 760,
      "arm_tube_material": "Carbon fibre",
      "bearing_type": "Ball bearings"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-clearaudio",
    "source_url": "https://www.clearaudio.org/en/products/tonearms-universal.php",
    "confidence": "manufacturer published",
    "notes": "Total weight includes counterweight and is not an effective mass. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-audio-technica-at1009",
    "kind": "tonearm",
    "brand": "Audio-Technica",
    "model": "AT1009",
    "aliases": [],
    "specs": {
      "effective_length_mm": 240,
      "overhang_mm": 15,
      "offset_angle_deg": 21.5
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-audio-technica-at1010",
    "kind": "tonearm",
    "brand": "Audio-Technica",
    "model": "AT1010",
    "aliases": [],
    "specs": {
      "effective_length_mm": 240,
      "overhang_mm": 15,
      "offset_angle_deg": 21.5
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-breuer-dynamic-5a",
    "kind": "tonearm",
    "brand": "Breuer",
    "model": "Dynamic 5A",
    "aliases": [],
    "specs": {
      "effective_length_mm": 228,
      "overhang_mm": 20,
      "offset_angle_deg": 25.5
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-decca-london-international",
    "kind": "tonearm",
    "brand": "Decca-London",
    "model": "International",
    "aliases": [],
    "specs": {
      "effective_length_mm": 232,
      "overhang_mm": 16,
      "offset_angle_deg": 27
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-denon-da-305",
    "kind": "tonearm",
    "brand": "Denon",
    "model": "DA-305",
    "aliases": [],
    "specs": {
      "effective_length_mm": 244,
      "overhang_mm": 14,
      "offset_angle_deg": 20.5
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-dynavector-dv-505",
    "kind": "tonearm",
    "brand": "Dynavector",
    "model": "DV-505",
    "aliases": [],
    "specs": {
      "effective_length_mm": 241,
      "overhang_mm": 15,
      "offset_angle_deg": 21.5
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-fidelity-research-fr-12",
    "kind": "tonearm",
    "brand": "Fidelity Research",
    "model": "FR-12",
    "aliases": [],
    "specs": {
      "effective_length_mm": 230,
      "overhang_mm": 17.068,
      "offset_angle_deg": 23.442
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-fidelity-research-fr-64s",
    "kind": "tonearm",
    "brand": "Fidelity Research",
    "model": "FR-64S",
    "aliases": [],
    "specs": {
      "effective_length_mm": 245,
      "overhang_mm": 15.948,
      "offset_angle_deg": 21.93
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-grace-g-707-mk-ii",
    "kind": "tonearm",
    "brand": "Grace",
    "model": "G-707 Mk II",
    "aliases": [],
    "specs": {
      "effective_length_mm": 237,
      "overhang_mm": 15,
      "offset_angle_deg": 24
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-hadcock-super-unilift-mk-iii",
    "kind": "tonearm",
    "brand": "Hadcock",
    "model": "Super Unilift Mk III",
    "aliases": [],
    "specs": {
      "effective_length_mm": 228.9,
      "overhang_mm": 16.05,
      "offset_angle_deg": 23
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-infinity-black-widow-gf",
    "kind": "tonearm",
    "brand": "Infinity",
    "model": "Black Widow GF",
    "aliases": [],
    "specs": {
      "effective_length_mm": 237,
      "overhang_mm": 14.359,
      "offset_angle_deg": 21.017
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-jml-ta-3a",
    "kind": "tonearm",
    "brand": "JML",
    "model": "TA-3A",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "overhang_mm": 18.156,
      "offset_angle_deg": 24.102
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-lustre-gst-801",
    "kind": "tonearm",
    "brand": "Lustre",
    "model": "GST-801",
    "aliases": [],
    "specs": {
      "effective_length_mm": 240,
      "overhang_mm": 15,
      "offset_angle_deg": 22.5
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-magnepan-arm-1980-table-i",
    "kind": "tonearm",
    "brand": "Magnepan",
    "model": "Arm (1980 Table I)",
    "aliases": [],
    "specs": {
      "effective_length_mm": 241.3,
      "overhang_mm": 17.145,
      "offset_angle_deg": 22.8
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-mayware-formula-4-mk-iii",
    "kind": "tonearm",
    "brand": "Mayware",
    "model": "Formula 4 Mk III",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "overhang_mm": 17.342,
      "offset_angle_deg": 23.667
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-j-a-michell-fluid-arm",
    "kind": "tonearm",
    "brand": "J. A. Michell",
    "model": "Fluid Arm",
    "aliases": [],
    "specs": {
      "effective_length_mm": 232,
      "overhang_mm": 17.88,
      "offset_angle_deg": 23.75
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-keith-monks-m9ba-mk-3",
    "kind": "tonearm",
    "brand": "Keith Monks",
    "model": "M9BA Mk 3",
    "aliases": [],
    "specs": {
      "effective_length_mm": 228.6,
      "overhang_mm": 16.184,
      "offset_angle_deg": 23
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-saec-we-308-sx",
    "kind": "tonearm",
    "brand": "SAEC",
    "model": "WE-308 SX",
    "aliases": [],
    "specs": {
      "effective_length_mm": 240,
      "overhang_mm": 5,
      "offset_angle_deg": 11.974
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-series-20-pa1000",
    "kind": "tonearm",
    "brand": "Series 20",
    "model": "PA1000",
    "aliases": [],
    "specs": {
      "effective_length_mm": 237,
      "overhang_mm": 15,
      "offset_angle_deg": 21.683
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-sme-3009-series-iii",
    "kind": "tonearm",
    "brand": "SME",
    "model": "3009 Series III",
    "aliases": [],
    "specs": {
      "effective_length_mm": 231.19,
      "overhang_mm": 15.856,
      "offset_angle_deg": 22.6
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-technics-epa-100",
    "kind": "tonearm",
    "brand": "Technics",
    "model": "EPA-100",
    "aliases": [],
    "specs": {
      "effective_length_mm": 250,
      "overhang_mm": 15,
      "offset_angle_deg": 21
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-ultracraft-ac-300-mk-ii",
    "kind": "tonearm",
    "brand": "Ultracraft",
    "model": "AC-300 Mk II",
    "aliases": [],
    "specs": {
      "effective_length_mm": 237,
      "overhang_mm": 15,
      "offset_angle_deg": 22
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-shure-1980",
    "source_url": "https://content-files.shure.com/KnowledgeBaseFiles/phono-cartridge-alignment/tonearm-geometry-and-setup.pdf",
    "confidence": "historical technical publication; verify exact variant",
    "notes": "Historical geometry transcribed from Table I, first three numeric columns, visually checked. Values are the publication’s manufacturer-supplied/as-set-up figures, not the adjacent calculated optimum columns. Effective mass, modern availability and undocumented revisions are unknown. Check original mounting instructions before drilling. No complete-assembly scalar effective mass is supplied for automatic resonance input. Specifications checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (PDF page; Table I)"
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-500-neo-9-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-500 NEO 9 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 10,
      "effective_length_mm": 239.3,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.3,
      "cartridge_weight_range_g": "6–16",
      "arm_tube_material": "Dual-layer carbon",
      "armboard_mount": "Rega; optional SME"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-500-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-1000-neo-9-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-1000 NEO 9 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 9.3,
      "effective_length_mm": 239.3,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.3,
      "cartridge_weight_range_g": "6–16",
      "arm_tube_material": "Dual-layer carbon",
      "armboard_mount": "Rega or SME"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer range discrepancy",
        "value": "Live page gives cartridge balance range 6–16 g; general brochure gives 4–16 g. Verify revision/counterweight.",
        "source": "Acoustic Signature general brochure",
        "url": "https://www.acoustic-signature.com/files/downloads/acoustic-signature-all-products-brochure-a4-en.pdf"
      }
    ],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-1000-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-1000-neo-12-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-1000 NEO 12 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 12.3,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.8,
      "overhang_mm": 13.2,
      "cartridge_weight_range_g": "6–16",
      "arm_tube_material": "Dual-layer carbon",
      "armboard_mount": "Rega or SME"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer range discrepancy",
        "value": "Live page gives cartridge balance range 6–16 g; general brochure gives 4–16 g. Verify revision/counterweight.",
        "source": "Acoustic Signature general brochure",
        "url": "https://www.acoustic-signature.com/files/downloads/acoustic-signature-all-products-brochure-a4-en.pdf"
      }
    ],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-1000-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-2000-neo-9-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-2000 NEO 9 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 9.6,
      "effective_length_mm": 239.3,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.3,
      "cartridge_weight_range_g": "6–16",
      "arm_tube_material": "Dual-layer carbon",
      "armboard_mount": "Rega or SME"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer range discrepancy",
        "value": "Live page/manual give cartridge balance 6–16 g; older general brochure gives 4–16 g.",
        "source": "Acoustic Signature general brochure",
        "url": "https://www.acoustic-signature.com/files/downloads/acoustic-signature-all-products-brochure-a4-en.pdf"
      }
    ],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-2000-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-2000-neo-12-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-2000 NEO 12 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 12.6,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.8,
      "overhang_mm": 13.2,
      "cartridge_weight_range_g": "6–16",
      "arm_tube_material": "Dual-layer carbon",
      "armboard_mount": "Rega or SME"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer range discrepancy",
        "value": "Live page/manual give cartridge balance 6–16 g; older general brochure gives 4–16 g.",
        "source": "Acoustic Signature general brochure",
        "url": "https://www.acoustic-signature.com/files/downloads/acoustic-signature-all-products-brochure-a4-en.pdf"
      }
    ],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-2000-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-5000-neo-9-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-5000 NEO 9 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 12.4,
      "effective_length_mm": 239.3,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.3,
      "cartridge_weight_range_g": "6–16",
      "arm_tube_material": "Triple-layer carbon",
      "armboard_mount": "SME"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-5000-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-5000-neo-12-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-5000 NEO 12 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 14.4,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.8,
      "overhang_mm": 13.2,
      "cartridge_weight_range_g": "6–16",
      "arm_tube_material": "Triple-layer carbon",
      "armboard_mount": "SME"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-5000-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-7000-neo-9-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-7000 NEO 9 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 10.2,
      "effective_length_mm": 239.3,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.3,
      "cartridge_weight_range_g": "6–16",
      "arm_tube_material": "3D-damped carbon",
      "armboard_mount": "SME"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-7000-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-7000-neo-12-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-7000 NEO 12 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 13.9,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.8,
      "overhang_mm": 13.2,
      "cartridge_weight_range_g": "6–16",
      "arm_tube_material": "3D-damped carbon",
      "armboard_mount": "SME"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-7000-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-9000-neo-9-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-9000 NEO 9 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 14.7,
      "effective_length_mm": 239.3,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.3,
      "cartridge_weight_range_g": "6–16",
      "arm_tube_material": "Damped multi-structure aluminium",
      "armboard_mount": "SME"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-9000-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-9000-neo-12-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-9000 NEO 12 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 16.1,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.8,
      "overhang_mm": 13.2,
      "cartridge_weight_range_g": "6–16",
      "arm_tube_material": "Damped multi-structure aluminium",
      "armboard_mount": "SME"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-9000-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-10000-neo-9-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-10000 NEO 9 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 14.8,
      "effective_length_mm": 239.3,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.3,
      "cartridge_weight_range_g": "5–16",
      "arm_tube_material": "Damped multi-structure aluminium",
      "armboard_mount": "SME",
      "armboard_mount_distance_mm": 212
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-10000-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-acoustic-signature-ta-10000-neo-12-inch",
    "kind": "tonearm",
    "brand": "Acoustic Signature",
    "model": "TA-10000 NEO 12 inch",
    "aliases": [],
    "specs": {
      "effective_mass_g": 15.2,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.8,
      "overhang_mm": 13.2,
      "cartridge_weight_range_g": "5–16",
      "arm_tube_material": "Damped multi-structure aluminium",
      "armboard_mount": "SME",
      "armboard_mount_distance_mm": 287
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-acoustic-signature",
    "source_url": "https://www.acoustic-signature.com/products/tonearms/ta-10000-neo/",
    "confidence": "manufacturer published",
    "notes": "Dimensions come from the model-specific technical table. The maker’s cartridge-dependent tilt-angle entries are not treated as a universal fixed offset angle. Cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-reed-1h-9-5-inch",
    "kind": "tonearm",
    "brand": "Reed",
    "model": "1H 9.5 inch",
    "aliases": [],
    "specs": {
      "nominal_length_in": 9.5,
      "pivot_to_spindle_mm": 223,
      "armboard_mount_distance_mm": 223,
      "overhang_mm": 17,
      "offset_angle_deg": 22.9,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Replaceable Reed headshell",
      "arm_tube_material": "Carbon fibre, internally wood-damped",
      "effective_mass_g": 12,
      "effective_mass_basis": "Maker approximate carbon-fibre armwand configuration",
      "bearing_type": "Cardanic / thrust pivot"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-reed",
    "source_url": "https://www.reed.lt/product/reed-1h/",
    "confidence": "manufacturer published",
    "notes": "Nominal inch designation is retained; no exact millimetre length is invented from a rounded inch class. Mounting-column and pivot distances are separate dimensions. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-reed-1h-10-5-inch",
    "kind": "tonearm",
    "brand": "Reed",
    "model": "1H 10.5 inch",
    "aliases": [],
    "specs": {
      "nominal_length_in": 10.5,
      "pivot_to_spindle_mm": 251.6,
      "armboard_mount_distance_mm": 251.6,
      "overhang_mm": 15.4,
      "offset_angle_deg": 20.7,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Replaceable Reed headshell",
      "arm_tube_material": "Carbon fibre, internally wood-damped",
      "effective_mass_g": 15,
      "effective_mass_basis": "Maker approximate carbon-fibre armwand configuration",
      "bearing_type": "Cardanic / thrust pivot"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-reed",
    "source_url": "https://www.reed.lt/product/reed-1h/",
    "confidence": "manufacturer published",
    "notes": "Nominal inch designation is retained; no exact millimetre length is invented from a rounded inch class. Mounting-column and pivot distances are separate dimensions. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-reed-1h-12-inch",
    "kind": "tonearm",
    "brand": "Reed",
    "model": "1H 12 inch",
    "aliases": [],
    "specs": {
      "nominal_length_in": 12,
      "pivot_to_spindle_mm": 295.6,
      "armboard_mount_distance_mm": 295.6,
      "overhang_mm": 13.4,
      "offset_angle_deg": 17.6,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Replaceable Reed headshell",
      "arm_tube_material": "Carbon fibre, internally wood-damped",
      "effective_mass_g": 18,
      "effective_mass_basis": "Maker approximate carbon-fibre armwand configuration",
      "bearing_type": "Cardanic / thrust pivot"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-reed",
    "source_url": "https://www.reed.lt/product/reed-1h/",
    "confidence": "manufacturer published",
    "notes": "Nominal inch designation is retained; no exact millimetre length is invented from a rounded inch class. Mounting-column and pivot distances are separate dimensions. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-reed-2g-9-5-inch",
    "kind": "tonearm",
    "brand": "Reed",
    "model": "2G 9.5 inch",
    "aliases": [],
    "specs": {
      "nominal_length_in": 9.5,
      "pivot_to_spindle_mm": 223,
      "armboard_mount_distance_mm": 205.5,
      "overhang_mm": 17,
      "offset_angle_deg": 22.9,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Replaceable Reed headshell",
      "arm_tube_material": "Choice of wood armwand",
      "effective_mass_options_g": "Wenge 10; Makassar ebony 12; Cocobolo 12; Teak 8",
      "effective_mass_basis": "Armwand-material dependent; choose/measure actual configuration"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer mass table discrepancy",
        "value": "Main specification says 14–22 g depending on armwand/headshell, while material table spans 8–18 g. Do not choose a scalar mass without identifying the armwand and headshell.",
        "source": "Reed 2G product page",
        "url": "https://www.reed.lt/product/reed-2g/"
      }
    ],
    "source": "tonearms-reed",
    "source_url": "https://www.reed.lt/product/reed-2g/",
    "confidence": "manufacturer published",
    "notes": "Nominal inch designation is retained; no exact millimetre length is invented from a rounded inch class. Mounting-column and pivot distances are separate dimensions. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-reed-2g-10-5-inch",
    "kind": "tonearm",
    "brand": "Reed",
    "model": "2G 10.5 inch",
    "aliases": [],
    "specs": {
      "nominal_length_in": 10.5,
      "pivot_to_spindle_mm": 251.6,
      "armboard_mount_distance_mm": 236.1,
      "overhang_mm": 15.4,
      "offset_angle_deg": 20.7,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Replaceable Reed headshell",
      "arm_tube_material": "Choice of wood armwand",
      "effective_mass_options_g": "Wenge 12; Makassar ebony 14; Cocobolo 14; Teak 10",
      "effective_mass_basis": "Armwand-material dependent; choose/measure actual configuration"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer mass table discrepancy",
        "value": "Main specification says 14–22 g depending on armwand/headshell, while material table spans 8–18 g. Do not choose a scalar mass without identifying the armwand and headshell.",
        "source": "Reed 2G product page",
        "url": "https://www.reed.lt/product/reed-2g/"
      }
    ],
    "source": "tonearms-reed",
    "source_url": "https://www.reed.lt/product/reed-2g/",
    "confidence": "manufacturer published",
    "notes": "Nominal inch designation is retained; no exact millimetre length is invented from a rounded inch class. Mounting-column and pivot distances are separate dimensions. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-reed-2g-12-inch",
    "kind": "tonearm",
    "brand": "Reed",
    "model": "2G 12 inch",
    "aliases": [],
    "specs": {
      "nominal_length_in": 12,
      "pivot_to_spindle_mm": 295.6,
      "armboard_mount_distance_mm": 283.8,
      "overhang_mm": 13.4,
      "offset_angle_deg": 17.6,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Replaceable Reed headshell",
      "arm_tube_material": "Choice of wood armwand",
      "effective_mass_options_g": "Wenge 14; Makassar ebony 18; Cocobolo 18; Teak 12",
      "effective_mass_basis": "Armwand-material dependent; choose/measure actual configuration"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer mass table discrepancy",
        "value": "Main specification says 14–22 g depending on armwand/headshell, while material table spans 8–18 g. Do not choose a scalar mass without identifying the armwand and headshell.",
        "source": "Reed 2G product page",
        "url": "https://www.reed.lt/product/reed-2g/"
      }
    ],
    "source": "tonearms-reed",
    "source_url": "https://www.reed.lt/product/reed-2g/",
    "confidence": "manufacturer published",
    "notes": "Nominal inch designation is retained; no exact millimetre length is invented from a rounded inch class. Mounting-column and pivot distances are separate dimensions. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-reed-3p-9-5-inch",
    "kind": "tonearm",
    "brand": "Reed",
    "model": "3P 9.5 inch",
    "aliases": [],
    "specs": {
      "nominal_length_in": 9.5,
      "pivot_to_spindle_mm": 223,
      "armboard_mount_distance_mm": 205.5,
      "overhang_mm": 17,
      "offset_angle_deg": 22.9,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Replaceable Reed headshell",
      "arm_tube_material": "Choice of wood armwand",
      "effective_mass_options_g": "Wenge 10; Makassar ebony 12; Cocobolo 12; Teak 8",
      "effective_mass_basis": "Armwand-material dependent; choose/measure actual configuration"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-reed",
    "source_url": "https://www.reed.lt/product/reed-3p/",
    "confidence": "manufacturer published",
    "notes": "Nominal inch designation is retained; no exact millimetre length is invented from a rounded inch class. Mounting-column and pivot distances are separate dimensions. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-reed-3p-10-5-inch",
    "kind": "tonearm",
    "brand": "Reed",
    "model": "3P 10.5 inch",
    "aliases": [],
    "specs": {
      "nominal_length_in": 10.5,
      "pivot_to_spindle_mm": 251.6,
      "armboard_mount_distance_mm": 236.1,
      "overhang_mm": 15.4,
      "offset_angle_deg": 20.7,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Replaceable Reed headshell",
      "arm_tube_material": "Choice of wood armwand",
      "effective_mass_options_g": "Wenge 12; Makassar ebony 14; Cocobolo 14; Teak 10",
      "effective_mass_basis": "Armwand-material dependent; choose/measure actual configuration"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-reed",
    "source_url": "https://www.reed.lt/product/reed-3p/",
    "confidence": "manufacturer published",
    "notes": "Nominal inch designation is retained; no exact millimetre length is invented from a rounded inch class. Mounting-column and pivot distances are separate dimensions. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-reed-3p-12-inch",
    "kind": "tonearm",
    "brand": "Reed",
    "model": "3P 12 inch",
    "aliases": [],
    "specs": {
      "nominal_length_in": 12,
      "pivot_to_spindle_mm": 295.6,
      "armboard_mount_distance_mm": 283.8,
      "overhang_mm": 13.4,
      "offset_angle_deg": 17.6,
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes",
      "headshell": "Replaceable Reed headshell",
      "arm_tube_material": "Choice of wood armwand",
      "effective_mass_options_g": "Wenge 14; Makassar ebony 18; Cocobolo 18; Teak 12",
      "effective_mass_basis": "Armwand-material dependent; choose/measure actual configuration"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-reed",
    "source_url": "https://www.reed.lt/product/reed-3p/",
    "confidence": "manufacturer published",
    "notes": "Nominal inch designation is retained; no exact millimetre length is invented from a rounded inch class. Mounting-column and pivot distances are separate dimensions. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-reed-5a",
    "kind": "tonearm",
    "brand": "Reed",
    "model": "5A",
    "aliases": [],
    "specs": {
      "bearing_type": "Tangential-pivot; Double Birch/Thales geometry",
      "armboard_mount_distance_mm": 251,
      "effective_mass_options_g": "Main spec 10–16; armwand table/custom range 8–16",
      "overhang_mm": 0,
      "offset_angle_deg": 0,
      "tracking_force_range_mn": "10–30",
      "cartridge_weight_range_g": "5.5–19.5 standard; 4–25 alternate configuration",
      "vta_adjustment": "±0.2 mm",
      "azimuth_adjustment": "±8°"
    },
    "fit": [],
    "claims": [
      {
        "type": "Configuration-dependent manufacturer mass",
        "value": "Main specification 10–16 g; later armwand table states adjustable 8–16 g. No single mass is assumed.",
        "source": "Reed 5A",
        "url": "https://www.reed.lt/product/reed-5a/"
      }
    ],
    "source": "tonearms-reed",
    "source_url": "https://www.reed.lt/product/reed-5a/",
    "confidence": "manufacturer published",
    "notes": "Do not apply ordinary fixed-pivot mounting assumptions to this linkage arm; use its supplied template. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-sorane-sa-1-2",
    "kind": "tonearm",
    "brand": "Sorane",
    "model": "SA-1.2",
    "aliases": [
      "Abis SA-1.2",
      "SA-1.2B",
      "SA-1.2BCS"
    ],
    "specs": {
      "effective_length_mm": 239,
      "pivot_to_spindle_mm": 223,
      "overhang_mm": 16,
      "offset_angle_deg": 22.25,
      "headshell": "Detachable; use model-specific supplied headshell",
      "cartridge_headshell_weight_range_g": "15–45"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-sorane",
    "source_url": "https://youtek.jp/pdf/catalogue/SORANE_8P.pdf",
    "confidence": "manufacturer published",
    "notes": "Figures are the 2018 manufacturer brochure; balance limits include headshell where explicitly stated. Effective mass is not published in this document. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "5 (PDF page; specifications)"
  },
  {
    "id": "research-tonearm-sorane-ta-1",
    "kind": "tonearm",
    "brand": "Sorane",
    "model": "TA-1",
    "aliases": [
      "Abis TA-1"
    ],
    "specs": {
      "effective_length_mm": 232,
      "pivot_to_spindle_mm": 216,
      "overhang_mm": 16,
      "offset_angle_deg": 22,
      "headshell": "Detachable; use model-specific supplied headshell",
      "cartridge_headshell_weight_range_g": "15–29"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer revision discrepancy",
        "value": "2018 brochure gives 15–29 g including headshell. September 2018 manual text gives 15–32 g; TA-1L has an optional heavier counterweight. Verify exact counterweight/revision.",
        "source": "Sorane TA-1/TA-1L September 2018 manual",
        "url": "https://youtek.jp/pdf/manual/manual_sorane_ta1_201809.pdf"
      }
    ],
    "source": "tonearms-sorane",
    "source_url": "https://youtek.jp/pdf/catalogue/SORANE_8P.pdf",
    "confidence": "manufacturer published",
    "notes": "Figures are the 2018 manufacturer brochure; balance limits include headshell where explicitly stated. Effective mass is not published in this document. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "5 (PDF page; specifications)"
  },
  {
    "id": "research-tonearm-sorane-ta-1l",
    "kind": "tonearm",
    "brand": "Sorane",
    "model": "TA-1L",
    "aliases": [
      "Abis TA-1L"
    ],
    "specs": {
      "effective_length_mm": 322,
      "pivot_to_spindle_mm": 310,
      "overhang_mm": 12,
      "offset_angle_deg": 16.5,
      "headshell": "Detachable; use model-specific supplied headshell",
      "cartridge_headshell_weight_range_g": "15–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer revision discrepancy",
        "value": "2018 brochure gives 15–24 g including headshell. September 2018 manual text gives 15–35 g; TA-1L has an optional heavier counterweight. Verify exact counterweight/revision.",
        "source": "Sorane TA-1/TA-1L September 2018 manual",
        "url": "https://youtek.jp/pdf/manual/manual_sorane_ta1_201809.pdf"
      }
    ],
    "source": "tonearms-sorane",
    "source_url": "https://youtek.jp/pdf/catalogue/SORANE_8P.pdf",
    "confidence": "manufacturer published",
    "notes": "Figures are the 2018 manufacturer brochure; balance limits include headshell where explicitly stated. Effective mass is not published in this document. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "5 (PDF page; specifications)"
  },
  {
    "id": "research-tonearm-sorane-za-12",
    "kind": "tonearm",
    "brand": "Sorane",
    "model": "ZA-12",
    "aliases": [
      "Abis ZA-12",
      "ZA-12B"
    ],
    "specs": {
      "effective_length_mm": 322,
      "pivot_to_spindle_mm": 310,
      "overhang_mm": 12,
      "offset_angle_deg": 16.5,
      "headshell": "Detachable; use model-specific supplied headshell",
      "reported_max_cartridge_weight_g": 40
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-sorane",
    "source_url": "https://youtek.jp/pdf/catalogue/SORANE_8P.pdf",
    "confidence": "manufacturer published",
    "notes": "Figures are the 2018 manufacturer brochure; balance limits include headshell where explicitly stated. Effective mass is not published in this document. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "5 (PDF page; specifications)"
  },
  {
    "id": "research-tonearm-jelco-sa-750d",
    "kind": "tonearm",
    "brand": "Jelco",
    "model": "SA-750D",
    "aliases": [
      "SA-750DB"
    ],
    "specs": {
      "effective_length_mm": 229,
      "pivot_to_spindle_mm": 214,
      "overhang_mm": 15,
      "offset_angle_deg": 22,
      "cartridge_weight_range_g": "4–12 standard; 12–24 optional counterweight",
      "height_adjustment_range_mm": "38–60",
      "bearing_type": "Pivoted S-shaped; oil damping",
      "headshell": "Detachable supplied headshell"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-jelco-750",
    "source_url": "https://www.belldream.jp/products/images/SA-750_manual.pdf",
    "confidence": "manufacturer published",
    "notes": "Japanese maker instruction sheet visually checked. Bronze/black cosmetic variants are aliases. Effective mass is not asserted from dealer or forum estimates. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "1 (PDF page; SA-750 specification table)"
  },
  {
    "id": "research-tonearm-jelco-sa-750e",
    "kind": "tonearm",
    "brand": "Jelco",
    "model": "SA-750E",
    "aliases": [],
    "specs": {
      "effective_length_mm": 255,
      "pivot_to_spindle_mm": 240,
      "overhang_mm": 15,
      "offset_angle_deg": 21,
      "cartridge_weight_range_g": "4–12 standard; 12–24 optional counterweight",
      "height_adjustment_range_mm": "38–60",
      "bearing_type": "Pivoted S-shaped; oil damping",
      "headshell": "Detachable supplied headshell"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-jelco-750",
    "source_url": "https://www.belldream.jp/products/images/SA-750_manual.pdf",
    "confidence": "manufacturer published",
    "notes": "Japanese maker instruction sheet visually checked. Bronze/black cosmetic variants are aliases. Effective mass is not asserted from dealer or forum estimates. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "1 (PDF page; SA-750 specification table)"
  },
  {
    "id": "research-tonearm-jelco-sa-750l",
    "kind": "tonearm",
    "brand": "Jelco",
    "model": "SA-750L",
    "aliases": [
      "SA-750LB"
    ],
    "specs": {
      "effective_length_mm": 305,
      "pivot_to_spindle_mm": 290,
      "overhang_mm": 15,
      "offset_angle_deg": 19,
      "cartridge_weight_range_g": "4–12 standard; 12–24 optional counterweight",
      "height_adjustment_range_mm": "38–60",
      "bearing_type": "Pivoted S-shaped; oil damping",
      "headshell": "Detachable supplied headshell"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-jelco-750",
    "source_url": "https://www.belldream.jp/products/images/SA-750_manual.pdf",
    "confidence": "manufacturer published",
    "notes": "Japanese maker instruction sheet visually checked. Bronze/black cosmetic variants are aliases. Effective mass is not asserted from dealer or forum estimates. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "1 (PDF page; SA-750 specification table)"
  },
  {
    "id": "research-tonearm-sme-m2-9",
    "kind": "tonearm",
    "brand": "SME",
    "model": "M2-9",
    "aliases": [],
    "specs": {
      "effective_mass_g": 9.5,
      "cartridge_weight_range_g": "5–12",
      "tracking_force_range_g": "0–2.5",
      "mount": "half-inch",
      "headshell": "Detachable magnesium headshell",
      "effective_mass_basis": "Maker nominal figure; verify headshell and revision",
      "effective_length_mm": 233.2,
      "pivot_to_spindle_mm": 215.4,
      "overhang_mm": 17.8
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer webpage typo/geometry discrepancy",
        "value": "M2 page prose states 233.2 mm; its dimensions table states 232.20 mm. The same table gives 215.40 mm pivot distance and 17.80 mm overhang (sum 233.20 mm). Verify manual/template.",
        "source": "SME M2 product page",
        "url": "https://sme.co.uk/product/m2-9-tonearm/"
      }
    ],
    "source": "tonearms-sme",
    "source_url": "https://sme.co.uk/wp-content/uploads/SME-series-m2-instructions.pdf",
    "confidence": "manufacturer published",
    "notes": "Original M2 manual specifications; M2-10 is a historical manual-listed variant. Do not confuse the M2 and M2-R ranges. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (printed specification page)"
  },
  {
    "id": "research-tonearm-sme-m2-10",
    "kind": "tonearm",
    "brand": "SME",
    "model": "M2-10",
    "aliases": [],
    "specs": {
      "effective_mass_g": 9.6,
      "cartridge_weight_range_g": "5–12",
      "tracking_force_range_g": "0–2.5",
      "mount": "half-inch",
      "headshell": "Detachable magnesium headshell",
      "effective_mass_basis": "Maker nominal figure; verify headshell and revision"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-sme",
    "source_url": "https://sme.co.uk/wp-content/uploads/SME-series-m2-instructions.pdf",
    "confidence": "manufacturer published",
    "notes": "Original M2 manual specifications; M2-10 is a historical manual-listed variant. Do not confuse the M2 and M2-R ranges. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (printed specification page)"
  },
  {
    "id": "research-tonearm-sme-m2-12",
    "kind": "tonearm",
    "brand": "SME",
    "model": "M2-12",
    "aliases": [],
    "specs": {
      "effective_mass_g": 12,
      "cartridge_weight_range_g": "5–12",
      "tracking_force_range_g": "0–2.5",
      "mount": "half-inch",
      "headshell": "Detachable magnesium headshell",
      "effective_mass_basis": "Maker nominal figure; verify headshell and revision",
      "effective_length_mm": 308.8,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 13.21
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-sme",
    "source_url": "https://sme.co.uk/wp-content/uploads/SME-series-m2-instructions.pdf",
    "confidence": "manufacturer published",
    "notes": "Original M2 manual specifications; M2-10 is a historical manual-listed variant. Do not confuse the M2 and M2-R ranges. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (printed specification page)"
  },
  {
    "id": "research-tonearm-sme-m2-9r",
    "kind": "tonearm",
    "brand": "SME",
    "model": "M2-9R",
    "aliases": [],
    "specs": {
      "effective_mass_g": 9.5,
      "cartridge_weight_max_g": 38,
      "plug_in_head_weight_max_g": 46,
      "tracking_force_range_g": "0–5",
      "mount": "half-inch",
      "headshell": "S2-R double draw-pin bayonet; azimuth adjustment",
      "effective_mass_basis": "Maker nominal mass; headshell inclusion not explicit, verify installed configuration",
      "effective_length_mm": 233.2,
      "pivot_to_spindle_mm": 215.4,
      "overhang_mm": 17.8,
      "offset_angle_deg": 23.63
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-sme",
    "source_url": "https://sme.co.uk/wp-content/uploads/SME-series-m2-9R-and-12-r.pdf",
    "confidence": "manufacturer published",
    "notes": "Balance limits distinguish a cartridge fitted to S2-R headshell from a complete plug-in pickup head; these are not cartridge compatibility approvals. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (printed specification page)"
  },
  {
    "id": "research-tonearm-sme-m2-12r",
    "kind": "tonearm",
    "brand": "SME",
    "model": "M2-12R",
    "aliases": [],
    "specs": {
      "effective_mass_g": 18,
      "cartridge_weight_max_g": 38,
      "plug_in_head_weight_max_g": 46,
      "tracking_force_range_g": "0–5",
      "mount": "half-inch",
      "headshell": "S2-R double draw-pin bayonet; azimuth adjustment",
      "effective_mass_basis": "Maker nominal mass; headshell inclusion not explicit, verify installed configuration"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-sme",
    "source_url": "https://sme.co.uk/wp-content/uploads/SME-series-m2-9R-and-12-r.pdf",
    "confidence": "manufacturer published",
    "notes": "Balance limits distinguish a cartridge fitted to S2-R headshell from a complete plug-in pickup head; these are not cartridge compatibility approvals. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "6 (printed specification page)"
  },
  {
    "id": "research-tonearm-sme-series-v",
    "kind": "tonearm",
    "brand": "SME",
    "model": "Series V",
    "aliases": [],
    "specs": {
      "effective_length_mm": 233.15,
      "pivot_to_spindle_mm": 215.35,
      "overhang_mm": 17.8,
      "offset_angle_deg": 23.635,
      "effective_mass_range_g": "10–11",
      "cartridge_weight_max_g": 14,
      "tracking_force_range_g": "0–3",
      "mount": "half-inch",
      "total_arm_weight_g": 720
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-sme",
    "source_url": "https://sme.co.uk/wp-content/uploads/SME-series-v-instructions.pdf",
    "confidence": "manufacturer published",
    "notes": "Legacy Series V manual specifies 10/11 g rather than one exact mass. No midpoint or single number is auto-selected. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "5 (printed specification page)"
  },
  {
    "id": "research-tonearm-sme-series-va",
    "kind": "tonearm",
    "brand": "SME",
    "model": "Series VA",
    "aliases": [],
    "specs": {
      "effective_length_mm": 233.15,
      "pivot_to_spindle_mm": 215.35,
      "overhang_mm": 17.8,
      "offset_angle_deg": 23.635,
      "effective_mass_range_g": "10–11",
      "cartridge_weight_range_g": "5–18",
      "tracking_force_range_g": "0–3",
      "mount": "half-inch"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-sme",
    "source_url": "https://sme.co.uk/wp-content/uploads/SME-MODEL-60-INSTRUCTIONS-AUGUST-2025.pdf",
    "confidence": "manufacturer published",
    "notes": "Model 60 manual’s Series VA tonearm specifications; do not silently substitute earlier Series V cartridge-balance limits. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "23 (printed general arrangement/specification page)"
  },
  {
    "id": "research-tonearm-sme-309",
    "kind": "tonearm",
    "brand": "SME",
    "model": "309",
    "aliases": [],
    "specs": {
      "effective_mass_g": 9.5,
      "cartridge_weight_range_g": "6–17",
      "tracking_force_range_g": "0–2.5",
      "armboard_mount_distance_mm": 215.4,
      "headshell": "Detachable magnesium",
      "bearing_type": "Ball race bearings"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-sme",
    "source_url": "https://sme.co.uk/wp-content/uploads/SME-MODEL-8-MANUAL-APRIL-2025-web.pdf",
    "confidence": "manufacturer published",
    "notes": "Model 8 April 2025 manual identifies this installed tonearm as 309. Numerical data is from its tonearm specification table, not an older unrelated 309 revision. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "15 (PDF page; tonearm specification table)"
  },
  {
    "id": "research-tonearm-sme-312s",
    "kind": "tonearm",
    "brand": "SME",
    "model": "312S",
    "aliases": [],
    "specs": {
      "effective_mass_g": 14,
      "effective_length_mm": 308.2,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 12.6,
      "offset_angle_deg": 17.28,
      "cartridge_weight_range_g": "7–19; up to 24.5 with one accessory weight; up to 30 with two",
      "mount": "half-inch",
      "arm_tube_material": "Magnesium",
      "total_arm_weight_g": 820
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-sme",
    "source_url": "https://sme.co.uk/wp-content/uploads/MODEL-312S-apr-18.pdf",
    "confidence": "manufacturer published",
    "notes": "April 2018 maker sheet; additional counterweight options change balance limits. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "2 (PDF page; dimensions/specifications)"
  },
  {
    "id": "research-tonearm-origin-live-silver-9-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Silver 9 inch (legacy chart)",
    "aliases": [
      "Silver 9 inch"
    ],
    "specs": {
      "effective_mass_g": 12,
      "effective_length_mm": 237,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.24,
      "offset_angle_deg": 22,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry discrepancy",
        "value": "Legacy chart gives effective length 237 mm, pivot 222 mm and overhang 17.24 mm; these do not sum consistently (222 + 17.24 = 239.24 mm). Later FAQ describes 239 mm standard arms. Verify exact generation/template.",
        "source": "Origin Live legacy chart and FAQ",
        "url": "https://www.originlive.com/faq-items/tonearm-information/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-silver-12-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Silver 12 inch (legacy chart)",
    "aliases": [
      "Silver 12 inch"
    ],
    "specs": {
      "effective_mass_g": 16.2,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 13.2,
      "offset_angle_deg": 17.6,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry rounding",
        "value": "Legacy chart rounds effective length to 309 mm, whereas its 295.6 mm pivot distance plus 13.2 mm overhang equals 308.8 mm. Values are retained as printed; verify the original template.",
        "source": "Origin Live legacy comparison chart",
        "url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-onyx-9-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Onyx 9 inch (legacy chart)",
    "aliases": [
      "Onyx 9 inch"
    ],
    "specs": {
      "effective_mass_g": 12,
      "effective_length_mm": 237,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.24,
      "offset_angle_deg": 22,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry discrepancy",
        "value": "Legacy chart gives effective length 237 mm, pivot 222 mm and overhang 17.24 mm; these do not sum consistently (222 + 17.24 = 239.24 mm). Later FAQ describes 239 mm standard arms. Verify exact generation/template.",
        "source": "Origin Live legacy chart and FAQ",
        "url": "https://www.originlive.com/faq-items/tonearm-information/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-onyx-12-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Onyx 12 inch (legacy chart)",
    "aliases": [
      "Onyx 12 inch"
    ],
    "specs": {
      "effective_mass_g": 16.2,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 13.2,
      "offset_angle_deg": 17.6,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry rounding",
        "value": "Legacy chart rounds effective length to 309 mm, whereas its 295.6 mm pivot distance plus 13.2 mm overhang equals 308.8 mm. Values are retained as printed; verify the original template.",
        "source": "Origin Live legacy comparison chart",
        "url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-zephyr-9-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Zephyr 9 inch (legacy chart)",
    "aliases": [
      "Zephyr 9 inch"
    ],
    "specs": {
      "effective_mass_g": 12.4,
      "effective_length_mm": 237,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.24,
      "offset_angle_deg": 22,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry discrepancy",
        "value": "Legacy chart gives effective length 237 mm, pivot 222 mm and overhang 17.24 mm; these do not sum consistently (222 + 17.24 = 239.24 mm). Later FAQ describes 239 mm standard arms. Verify exact generation/template.",
        "source": "Origin Live legacy chart and FAQ",
        "url": "https://www.originlive.com/faq-items/tonearm-information/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-zephyr-12-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Zephyr 12 inch (legacy chart)",
    "aliases": [
      "Zephyr 12 inch"
    ],
    "specs": {
      "effective_mass_g": 16.2,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 13.2,
      "offset_angle_deg": 17.6,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry rounding",
        "value": "Legacy chart rounds effective length to 309 mm, whereas its 295.6 mm pivot distance plus 13.2 mm overhang equals 308.8 mm. Values are retained as printed; verify the original template.",
        "source": "Origin Live legacy comparison chart",
        "url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-encounter-9-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Encounter 9 inch (legacy chart)",
    "aliases": [
      "Encounter 9 inch"
    ],
    "specs": {
      "effective_mass_g": 12.5,
      "effective_length_mm": 237,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.24,
      "offset_angle_deg": 22,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry discrepancy",
        "value": "Legacy chart gives effective length 237 mm, pivot 222 mm and overhang 17.24 mm; these do not sum consistently (222 + 17.24 = 239.24 mm). Later FAQ describes 239 mm standard arms. Verify exact generation/template.",
        "source": "Origin Live legacy chart and FAQ",
        "url": "https://www.originlive.com/faq-items/tonearm-information/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-encounter-12-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Encounter 12 inch (legacy chart)",
    "aliases": [
      "Encounter 12 inch"
    ],
    "specs": {
      "effective_mass_g": 16.2,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 13.2,
      "offset_angle_deg": 17.6,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry rounding",
        "value": "Legacy chart rounds effective length to 309 mm, whereas its 295.6 mm pivot distance plus 13.2 mm overhang equals 308.8 mm. Values are retained as printed; verify the original template.",
        "source": "Origin Live legacy comparison chart",
        "url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-illustrious-9-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Illustrious 9 inch (legacy chart)",
    "aliases": [
      "Illustrious 9 inch"
    ],
    "specs": {
      "effective_mass_g": 12.7,
      "effective_length_mm": 237,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.24,
      "offset_angle_deg": 22,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry discrepancy",
        "value": "Legacy chart gives effective length 237 mm, pivot 222 mm and overhang 17.24 mm; these do not sum consistently (222 + 17.24 = 239.24 mm). Later FAQ describes 239 mm standard arms. Verify exact generation/template.",
        "source": "Origin Live legacy chart and FAQ",
        "url": "https://www.originlive.com/faq-items/tonearm-information/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-illustrious-12-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Illustrious 12 inch (legacy chart)",
    "aliases": [
      "Illustrious 12 inch"
    ],
    "specs": {
      "effective_mass_g": 16.875,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 13.2,
      "offset_angle_deg": 17.6,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry rounding",
        "value": "Legacy chart rounds effective length to 309 mm, whereas its 295.6 mm pivot distance plus 13.2 mm overhang equals 308.8 mm. Values are retained as printed; verify the original template.",
        "source": "Origin Live legacy comparison chart",
        "url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-conqueror-9-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Conqueror 9 inch (legacy chart)",
    "aliases": [
      "Conqueror 9 inch"
    ],
    "specs": {
      "effective_mass_g": 14,
      "effective_length_mm": 237,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.24,
      "offset_angle_deg": 22,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry discrepancy",
        "value": "Legacy chart gives effective length 237 mm, pivot 222 mm and overhang 17.24 mm; these do not sum consistently (222 + 17.24 = 239.24 mm). Later FAQ describes 239 mm standard arms. Verify exact generation/template.",
        "source": "Origin Live legacy chart and FAQ",
        "url": "https://www.originlive.com/faq-items/tonearm-information/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-conqueror-12-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Conqueror 12 inch (legacy chart)",
    "aliases": [
      "Conqueror 12 inch"
    ],
    "specs": {
      "effective_mass_g": 18.9,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 13.2,
      "offset_angle_deg": 17.6,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry rounding",
        "value": "Legacy chart rounds effective length to 309 mm, whereas its 295.6 mm pivot distance plus 13.2 mm overhang equals 308.8 mm. Values are retained as printed; verify the original template.",
        "source": "Origin Live legacy comparison chart",
        "url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-enterprise-9-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Enterprise 9 inch (legacy chart)",
    "aliases": [
      "Enterprise 9 inch"
    ],
    "specs": {
      "effective_mass_g": 15.5,
      "effective_length_mm": 237,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.24,
      "offset_angle_deg": 22,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry discrepancy",
        "value": "Legacy chart gives effective length 237 mm, pivot 222 mm and overhang 17.24 mm; these do not sum consistently (222 + 17.24 = 239.24 mm). Later FAQ describes 239 mm standard arms. Verify exact generation/template.",
        "source": "Origin Live legacy chart and FAQ",
        "url": "https://www.originlive.com/faq-items/tonearm-information/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-enterprise-12-inch-legacy-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Enterprise 12 inch (legacy chart)",
    "aliases": [
      "Enterprise 12 inch"
    ],
    "specs": {
      "effective_mass_g": 20.925,
      "effective_length_mm": 309,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 13.2,
      "offset_angle_deg": 17.6,
      "armboard_hole_diameter_mm": "23–24"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry rounding",
        "value": "Legacy chart rounds effective length to 309 mm, whereas its 295.6 mm pivot distance plus 13.2 mm overhang equals 308.8 mm. Values are retained as printed; verify the original template.",
        "source": "Origin Live legacy comparison chart",
        "url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/hi-fi/tonearm/origin-live-tonearm-specifications/",
    "confidence": "manufacturer published",
    "notes": "Historical maker comparison, not an assertion that all current Mk5/other generation arms share these specifications. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-origin-live-alliance-9-inch-2018-chart",
    "kind": "tonearm",
    "brand": "Origin Live",
    "model": "Alliance 9 inch (2018 chart)",
    "aliases": [],
    "specs": {
      "effective_mass_g": 12,
      "effective_length_mm": 237,
      "pivot_to_spindle_mm": 222,
      "overhang_mm": 17.24,
      "offset_angle_deg": 22
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry discrepancy",
        "value": "Published effective length 237 mm conflicts with mounting distance 222 mm plus overhang 17.24 mm. Values retained as printed.",
        "source": "Origin Live January 2018 chart",
        "url": "https://www.originlive.com/wp-content/uploads/2018/01/Tonearm-Specifications-PDF.pdf"
      }
    ],
    "source": "tonearms-origin-live-legacy",
    "source_url": "https://www.originlive.com/wp-content/uploads/2018/01/Tonearm-Specifications-PDF.pdf",
    "confidence": "manufacturer published",
    "notes": "January 2018 maker chart. Published geometry is inconsistent: 222 + 17.24 does not equal 237 mm. Verify the exact arm/template. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "1 (PDF page)"
  },
  {
    "id": "research-tonearm-dynavector-dv-507-mkii",
    "kind": "tonearm",
    "brand": "Dynavector",
    "model": "DV-507 MkII",
    "aliases": [],
    "specs": {
      "effective_length_mm": 241,
      "overhang_mm": 15,
      "offset_angle_deg": 21.5,
      "cartridge_headshell_weight_range_g": "15–35",
      "total_arm_weight_g": 1380,
      "bearing_type": "Bi-axis inertia-controlled; dynamic balance with eddy-current damping",
      "headshell": "EIA four-pin connector",
      "height_adjustment_range_mm": "39–72 at sub-arm centre"
    },
    "fit": [],
    "claims": [
      {
        "type": "Unusual manufacturer tracking-force claim",
        "value": "Webpage says 0–38 g by 0.2 g steps. Verify the DV-507 MkII manual before using this figure; do not treat it as a recommended cartridge tracking force.",
        "source": "Dynavector DV-507 MkII specification page",
        "url": "https://www.dynavector.com/audio/507mk2.php"
      }
    ],
    "source": "tonearms-dynavector",
    "source_url": "https://www.dynavector.com/audio/507mk2.php",
    "confidence": "manufacturer published",
    "notes": "No scalar effective mass is published. Manufacturer webpage’s tracking-force range reads 0–38 g; this unusual figure is retained as a source claim, not silently corrected. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-dynavector-dv-507",
    "kind": "tonearm",
    "brand": "Dynavector",
    "model": "DV-507",
    "aliases": [],
    "specs": {
      "effective_length_mm": 241,
      "overhang_mm": 15,
      "total_length_mm": 360,
      "total_arm_weight_g": 1380,
      "bearing_type": "Bi-axis inertia separation; dynamic balance",
      "headshell": "EIA four-pin connector"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-dynavector",
    "source_url": "https://www.dynavector.com/pdf/dv_ebro2001.pdf",
    "confidence": "historical manufacturer brochure",
    "notes": "2001 manufacturer brochure; original DV-507 is retained separately from MkII. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-technics-sl-1200g-factory-arm",
    "kind": "tonearm",
    "brand": "Technics",
    "model": "SL-1200G factory arm",
    "aliases": [],
    "specs": {
      "effective_length_mm": 230,
      "overhang_mm": 15,
      "offset_angle_deg": 22,
      "cartridge_weight_range_g": "5.6–12 standard; 10–16.4 small auxiliary weight",
      "cartridge_headshell_weight_range_g": "14.3–20.7 standard; 18.7–25.1 small auxiliary weight"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-technics-current",
    "source_url": "https://www.technics.com/content/dam/Panasonic/au/en/PDF/Operating-Instructions-SL-1200G.pdf",
    "confidence": "manufacturer published",
    "notes": "Factory-installed tonearm for the named turntable, not a claim that any modified deck retains this arm. Do not copy the existing SL-1200MK2 effective mass to other models. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-technics-sl-1200gr-factory-arm",
    "kind": "tonearm",
    "brand": "Technics",
    "model": "SL-1200GR factory arm",
    "aliases": [],
    "specs": {
      "effective_length_mm": 230,
      "overhang_mm": 15,
      "offset_angle_deg": 22,
      "cartridge_weight_range_g": "5.6–12 standard; 10–16.4 auxiliary weight",
      "cartridge_headshell_weight_range_g": "14.3–20.7 standard; 18.7–25.1 auxiliary weight",
      "mount": "half-inch"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-technics-current",
    "source_url": "https://us.technics.com/products/direct-drive-turntable-system-sl-1200gr",
    "confidence": "manufacturer published",
    "notes": "Factory-installed tonearm for the named turntable, not a claim that any modified deck retains this arm. Do not copy the existing SL-1200MK2 effective mass to other models. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-technics-sl-1200gr2-factory-arm",
    "kind": "tonearm",
    "brand": "Technics",
    "model": "SL-1200GR2 factory arm",
    "aliases": [],
    "specs": {
      "effective_length_mm": 230,
      "overhang_mm": 15
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-technics-current",
    "source_url": "https://us.technics.com/products/direct-drive-turntable-system-ii-sl-1200gr2",
    "confidence": "manufacturer published",
    "notes": "Factory-installed tonearm for the named turntable, not a claim that any modified deck retains this arm. Do not copy the existing SL-1200MK2 effective mass to other models. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-technics-sl-1200mk7-factory-arm",
    "kind": "tonearm",
    "brand": "Technics",
    "model": "SL-1200MK7 factory arm",
    "aliases": [],
    "specs": {
      "effective_length_mm": 230,
      "overhang_mm": 15,
      "offset_angle_deg": 22,
      "tracking_force_range_g": "0–4",
      "cartridge_weight_range_g": "5.6–12",
      "mount": "half-inch"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-technics-current",
    "source_url": "https://jp.technics.com/support/download/operating-instructions/turntable/sl_1200mk7_dvqx2603ya_x1_jpn_basic_s.pdf",
    "confidence": "manufacturer published",
    "notes": "Factory-installed tonearm for the named turntable, not a claim that any modified deck retains this arm. Do not copy the existing SL-1200MK2 effective mass to other models. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-technics-sl-1500c-factory-arm",
    "kind": "tonearm",
    "brand": "Technics",
    "model": "SL-1500C factory arm",
    "aliases": [],
    "specs": {
      "effective_length_mm": 230,
      "overhang_mm": 15
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-technics-current",
    "source_url": "https://www.technics.com/content/dam/Panasonic/technics-de/de/produktdatenblaetter-download/2022/Technics-SL-1500C-Leaflet.pdf",
    "confidence": "manufacturer published",
    "notes": "Factory-installed tonearm for the named turntable, not a claim that any modified deck retains this arm. Do not copy the existing SL-1200MK2 effective mass to other models. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-audio-technica-at-lp120xusb-factory-arm",
    "kind": "tonearm",
    "brand": "Audio-Technica",
    "model": "AT-LP120XUSB factory arm",
    "aliases": [],
    "specs": {
      "effective_length_mm": 230.5,
      "overhang_mm": 16,
      "arm_type": "Static-balanced S-shaped",
      "cartridge_weight_range_g": "3.5–8.5",
      "headshell": "AT-HS6"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-audio-technica",
    "source_url": "https://docs.audio-technica.com/eu/AT-LP120XUSB_UM_162501380_V1_EN_web_190312.pdf",
    "confidence": "manufacturer published",
    "notes": "Factory-installed arm specification only. Cartridge/headshell-inclusive balance limits are kept separate from cartridge-only limits. Effective mass not published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-audio-technica-at-lp8x-factory-arm",
    "kind": "tonearm",
    "brand": "Audio-Technica",
    "model": "AT-LP8X factory arm",
    "aliases": [],
    "specs": {
      "effective_length_mm": 247,
      "overhang_mm": 15,
      "arm_type": "Static-balanced J-shaped",
      "cartridge_headshell_weight_range_g": "14–20 standard; 17.5–23.5 with sub-weight",
      "headshell": "AT-LT10"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-audio-technica",
    "source_url": "https://docs.audio-technica.com/eu/AT-LP8X-UM-EN.pdf",
    "confidence": "manufacturer published",
    "notes": "Factory-installed arm specification only. Cartridge/headshell-inclusive balance limits are kept separate from cartridge-only limits. Effective mass not published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-audio-technica-at-lp7x-factory-arm",
    "kind": "tonearm",
    "brand": "Audio-Technica",
    "model": "AT-LP7X factory arm",
    "aliases": [],
    "specs": {
      "effective_length_mm": 247,
      "overhang_mm": 15,
      "cartridge_headshell_weight_range_g": "14–19.5 standard; 17.5–23.5 light sub-counterweight; 22–28.5 heavy sub-counterweight",
      "height_adjustment_range_mm": "−2 to +4 with included cartridge/headshell"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-audio-technica",
    "source_url": "https://docs.audio-technica.com/all/AT-LP7X-UM-EN.pdf",
    "confidence": "manufacturer published",
    "notes": "Factory-installed arm specification only. Cartridge/headshell-inclusive balance limits are kept separate from cartridge-only limits. Effective mass not published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-audio-technica-at-lpa2-factory-arm",
    "kind": "tonearm",
    "brand": "Audio-Technica",
    "model": "AT-LPA2 factory arm",
    "aliases": [],
    "specs": {
      "effective_length_mm": 223.6,
      "overhang_mm": 18.6,
      "arm_type": "Static-balanced straight carbon",
      "arm_tube_material": "Carbon fibre",
      "tracking_force_range_g": "0–3",
      "cartridge_weight_range_g": "6.1–9.2 light counterweight; 9.2–13.9 heavy counterweight; excludes headshell",
      "height_adjustment_range_mm": "−1.5 to +7 with included cartridge"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-audio-technica",
    "source_url": "https://docs.audio-technica.com/eu/AT-LPA2-UM-EN.pdf",
    "confidence": "manufacturer published",
    "notes": "Factory-installed arm specification only. Cartridge/headshell-inclusive balance limits are kept separate from cartridge-only limits. Effective mass not published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-thomas-schick-schick-9-6-inch",
    "kind": "tonearm",
    "brand": "Thomas Schick",
    "model": "Schick 9.6 inch",
    "aliases": [],
    "specs": {
      "nominal_length_in": 9.6,
      "bearing_type": "Precision ball bearings",
      "cartridge_weight_min_g": 6,
      "headshell": "Not included; SME or SPU-G version must be specified",
      "manufacturer_compliance_guidance": "<22 µm/mN; frequency not stated",
      "signal_connection": "Captive RCA cable or optional five-pin connector"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-schick",
    "source_url": "https://thomas-schick.com/en/produkte/12-schick-arm",
    "confidence": "manufacturer published",
    "notes": "Manufacturer’s approximate cartridge/compliance guidance is not a verified fitment list. Do not treat unspecified-frequency compliance as 10 Hz. Exact geometry and effective mass are not inferred from magazine/dealer measurements. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-thomas-schick-schick-12-inch",
    "kind": "tonearm",
    "brand": "Thomas Schick",
    "model": "Schick 12 inch",
    "aliases": [],
    "specs": {
      "nominal_length_in": 12,
      "bearing_type": "Precision ball bearings",
      "cartridge_weight_min_g": 6,
      "headshell": "Not included; SME or SPU-G version must be specified",
      "manufacturer_compliance_guidance": "<20 µm/mN; frequency not stated",
      "signal_connection": "Captive RCA cable or optional five-pin connector"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-schick",
    "source_url": "https://thomas-schick.com/en/produkte/12-schick-arm",
    "confidence": "manufacturer published",
    "notes": "Manufacturer’s approximate cartridge/compliance guidance is not a verified fitment list. Do not treat unspecified-frequency compliance as 10 Hz. Exact geometry and effective mass are not inferred from magazine/dealer measurements. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-emt-909",
    "kind": "tonearm",
    "brand": "EMT",
    "model": "909",
    "aliases": [],
    "specs": {
      "effective_length_mm": 246.75,
      "pivot_to_spindle_mm": 230,
      "overhang_mm": 16.75,
      "offset_angle_deg": 22.25,
      "published_effective_mass_g": 10.3,
      "headshell": "EMT Tondose standard; Ortofon A-compatible INT option",
      "effective_mass_basis": "Maker arm figure; separate plug-in pickup-head configuration must be included/verified"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-emt",
    "source_url": "https://emt-tontechnik.ch/uploads/1/4/8/6/148642164/manual-emt-pro-tonearm.pdf",
    "confidence": "manufacturer published",
    "notes": "Version 1.3, 2 August 2022. PRO plug-in Tondose and HI half-inch versions are separate records; do not assume their connector or mass is interchangeable. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "13 (PDF page; specifications)"
  },
  {
    "id": "research-tonearm-emt-912",
    "kind": "tonearm",
    "brand": "EMT",
    "model": "912",
    "aliases": [],
    "specs": {
      "effective_length_mm": 310.15,
      "pivot_to_spindle_mm": 297,
      "overhang_mm": 13.15,
      "offset_angle_deg": 17.55,
      "published_effective_mass_g": 11.7,
      "headshell": "EMT Tondose standard; Ortofon A-compatible INT option",
      "effective_mass_basis": "Maker arm figure; separate plug-in pickup-head configuration must be included/verified"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-emt",
    "source_url": "https://emt-tontechnik.ch/uploads/1/4/8/6/148642164/manual-emt-pro-tonearm.pdf",
    "confidence": "manufacturer published",
    "notes": "Version 1.3, 2 August 2022. PRO plug-in Tondose and HI half-inch versions are separate records; do not assume their connector or mass is interchangeable. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "13 (PDF page; specifications)"
  },
  {
    "id": "research-tonearm-emt-909-hi",
    "kind": "tonearm",
    "brand": "EMT",
    "model": "909-HI",
    "aliases": [],
    "specs": {
      "effective_length_mm": 246.75,
      "pivot_to_spindle_mm": 230,
      "overhang_mm": 16.75,
      "offset_angle_deg": 22.25,
      "effective_mass_g": 10.3,
      "cartridge_weight_range_g": "10–25",
      "mount": "half-inch",
      "headshell": "Fixed hi-fi headshell"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-emt",
    "source_url": "https://emt-tontechnik.ch/uploads/1/4/8/6/148642164/manual-emt-hi-tonearm.pdf",
    "confidence": "manufacturer published",
    "notes": "Version 1.3, 2 August 2022. PRO plug-in Tondose and HI half-inch versions are separate records; do not assume their connector or mass is interchangeable. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "13 (PDF page; specifications)"
  },
  {
    "id": "research-tonearm-emt-912-hi",
    "kind": "tonearm",
    "brand": "EMT",
    "model": "912-HI",
    "aliases": [],
    "specs": {
      "effective_length_mm": 310.15,
      "pivot_to_spindle_mm": 297,
      "overhang_mm": 13.15,
      "offset_angle_deg": 17.55,
      "effective_mass_g": 11.4,
      "cartridge_weight_range_g": "8–25",
      "mount": "half-inch",
      "headshell": "Fixed hi-fi headshell"
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer mass discrepancy",
        "value": "English V1.3 HI manual specifies 11.4 g; German HI manual lists 11.7 g. Verify revision/configuration before relying on the nominal figure.",
        "source": "EMT German HI manual",
        "url": "https://emt-tontechnik.ch/uploads/1/4/8/6/148642164/anleitung-emt-hi-tonarm.pdf"
      }
    ],
    "source": "tonearms-emt",
    "source_url": "https://emt-tontechnik.ch/uploads/1/4/8/6/148642164/manual-emt-hi-tonearm.pdf",
    "confidence": "manufacturer published",
    "notes": "Version 1.3, 2 August 2022. PRO plug-in Tondose and HI half-inch versions are separate records; do not assume their connector or mass is interchangeable. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "13 (PDF page; specifications)"
  },
  {
    "id": "research-tonearm-korf-audio-ta-sf9",
    "kind": "tonearm",
    "brand": "Korf Audio",
    "model": "TA-SF9",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "pivot_to_spindle_mm": 214,
      "effective_mass_g": 19,
      "offset_angle_deg": 22,
      "arm_tube_material": "Stainless steel",
      "bearing_type": "Horizontal flexure pivot; ceramic rolling vertical bearings",
      "armboard_mount": "JIS/Linn (minimum 28 mm hole) or SME",
      "headshell": "Fixed alumina ceramic",
      "cartridge_weight_range_g": "5–15 standard; up to 25 with additional counterweight"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-korf",
    "source_url": "https://korfaudio.com/ta-sf9",
    "confidence": "manufacturer published",
    "notes": "Manufacturer mass and connector options are configuration-dependent; identify the installed headshell before relying on resonance output. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-korf-audio-ta-sf9r",
    "kind": "tonearm",
    "brand": "Korf Audio",
    "model": "TA-SF9R / HS-A02",
    "aliases": ["TA-SF9R"],
    "specs": {
      "effective_length_mm": 229,
      "pivot_to_spindle_mm": 214,
      "effective_mass_g": 28,
      "offset_angle_deg": 22,
      "arm_tube_material": "Stainless steel",
      "bearing_type": "Horizontal flexure pivot; ceramic rolling vertical bearings",
      "armboard_mount": "JIS/Linn (minimum 28 mm hole) or SME",
      "headshell": "Removable HS-A02 configuration for quoted complete mass",
      "effective_mass_without_headshell_g": 18,
      "effective_mass_basis": "With HS-A02 headshell; bare-arm value is separate. Current packages may contain HS-A03, which is not assigned the same mass.",
      "cartridge_headshell_weight_range_g": "10–35"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-korf",
    "source_url": "https://korfaudio.com/ta-sf9r-b",
    "confidence": "manufacturer published",
    "notes": "Manufacturer mass and connector options are configuration-dependent; identify the installed headshell before relying on resonance output. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-korf-audio-ta-sf11r",
    "kind": "tonearm",
    "brand": "Korf Audio",
    "model": "TA-SF11R / HS-A02",
    "aliases": ["TA-SF11R"],
    "specs": {
      "effective_length_mm": 278,
      "pivot_to_spindle_mm": 265,
      "effective_mass_g": 29,
      "offset_angle_deg": 19,
      "arm_tube_material": "Stainless steel",
      "bearing_type": "Horizontal flexure pivot; ceramic rolling vertical bearings",
      "armboard_mount": "JIS/Linn (minimum 28 mm hole) or SME",
      "headshell": "Removable HS-A02 configuration for quoted complete mass",
      "effective_mass_without_headshell_g": 19,
      "effective_mass_basis": "With HS-A02 headshell; bare-arm value is separate. Current packages may contain HS-A03, which is not assigned the same mass.",
      "cartridge_headshell_weight_range_g": "10–35"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-korf",
    "source_url": "https://korfaudio.com/ta-sf11r",
    "confidence": "manufacturer published",
    "notes": "Manufacturer mass and connector options are configuration-dependent; identify the installed headshell before relying on resonance output. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-korf-audio-ta-af9",
    "kind": "tonearm",
    "brand": "Korf Audio",
    "model": "TA-AF9",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "pivot_to_spindle_mm": 214,
      "effective_mass_g": 21,
      "offset_angle_deg": 22,
      "arm_tube_material": "Alumina ceramic",
      "bearing_type": "Horizontal flexure pivot; ceramic rolling vertical bearings",
      "armboard_mount": "JIS/Linn (minimum 28 mm hole) or SME",
      "headshell": "Fixed alumina ceramic",
      "cartridge_weight_range_g": "5–15 standard; up to 25 with additional counterweight"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-korf",
    "source_url": "https://korfaudio.com/ta-af9-10",
    "confidence": "manufacturer published",
    "notes": "Manufacturer mass and connector options are configuration-dependent; identify the installed headshell before relying on resonance output. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-korf-audio-ta-af10",
    "kind": "tonearm",
    "brand": "Korf Audio",
    "model": "TA-AF10",
    "aliases": [],
    "specs": {
      "effective_length_mm": 245,
      "pivot_to_spindle_mm": 230,
      "effective_mass_g": 21,
      "offset_angle_deg": 22,
      "arm_tube_material": "Alumina ceramic",
      "bearing_type": "Horizontal flexure pivot; ceramic rolling vertical bearings",
      "armboard_mount": "JIS/Linn (minimum 28 mm hole) or SME",
      "headshell": "Fixed alumina ceramic",
      "cartridge_weight_range_g": "5–15 standard; up to 25 with additional counterweight"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-korf",
    "source_url": "https://korfaudio.com/ta-af9-10",
    "confidence": "manufacturer published",
    "notes": "Manufacturer mass and connector options are configuration-dependent; identify the installed headshell before relying on resonance output. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-roksan-nima",
    "kind": "tonearm",
    "brand": "Roksan",
    "model": "NIMA",
    "aliases": [],
    "specs": {
      "effective_length_mm": 240,
      "pivot_to_spindle_mm": 222.5,
      "overhang_mm": 17.5,
      "effective_mass_g": 15.3,
      "cartridge_weight_range_g": "5–12",
      "manufacturer_tracking_weight_guidance_g": "1.5–3.5",
      "bearing_type": "Unipivot",
      "armboard_thickness_range_mm": "7–20",
      "vta_adjustment": "Yes",
      "azimuth_adjustment": "Yes"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-roksan",
    "source_url": "https://www.roksan.com/en/product-ranges/roksan-heritage/nima-tonearm-2003/",
    "confidence": "manufacturer published",
    "notes": "Heritage product page; tracking-weight guidance is an arm capability/recommendation, not the correct force for every cartridge. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-thorens-tp-92-9-inch",
    "kind": "tonearm",
    "brand": "Thorens",
    "model": "TP 92 9 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 232.8,
      "pivot_to_spindle_mm": 215,
      "offset_angle_deg": 23.66,
      "effective_mass_g": 11,
      "bearing_type": "Cardanic",
      "arm_tube_material": "Aluminium",
      "armboard_hole_diameter_mm": 18,
      "overhang_mm": 17.8
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-thorens",
    "source_url": "https://www.thorens.com/assets/downloads/TP%2092/en/bda-thorens-tonearm-tp92.pdf",
    "confidence": "manufacturer published",
    "notes": "Manual table visually cross-checked; use model/length-specific geometry. Source dimensions are preserved rather than silently reconciled. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "11 (PDF page; technical table)"
  },
  {
    "id": "research-tonearm-thorens-tp-92-10-inch",
    "kind": "tonearm",
    "brand": "Thorens",
    "model": "TP 92 10 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 254,
      "pivot_to_spindle_mm": 237.8,
      "offset_angle_deg": 21.6,
      "effective_mass_g": 14,
      "bearing_type": "Cardanic",
      "arm_tube_material": "Aluminium",
      "armboard_hole_diameter_mm": 18,
      "overhang_mm": 16.2
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-thorens",
    "source_url": "https://www.thorens.com/assets/downloads/TP%2092/en/bda-thorens-tonearm-tp92.pdf",
    "confidence": "manufacturer published",
    "notes": "Manual table visually cross-checked; use model/length-specific geometry. Source dimensions are preserved rather than silently reconciled. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "11 (PDF page; technical table)"
  },
  {
    "id": "research-tonearm-thorens-tp-92-12-inch",
    "kind": "tonearm",
    "brand": "Thorens",
    "model": "TP 92 12 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 304.8,
      "pivot_to_spindle_mm": 291.4,
      "offset_angle_deg": 17.8,
      "effective_mass_g": 21,
      "bearing_type": "Cardanic",
      "arm_tube_material": "Aluminium",
      "armboard_hole_diameter_mm": 18,
      "reported_overhang_mm": 17.8
    },
    "fit": [],
    "claims": [
      {
        "type": "Manufacturer geometry discrepancy",
        "value": "TP 92 manual 12-inch column prints overhang 17.8 mm, but its effective length 304.8 mm and mounting distance 291.4 mm differ by 13.4 mm. Published overhang retained separately; verify template.",
        "source": "Thorens TP 92 manual",
        "url": "https://www.thorens.com/assets/downloads/TP%2092/en/bda-thorens-tonearm-tp92.pdf"
      }
    ],
    "source": "tonearms-thorens",
    "source_url": "https://www.thorens.com/assets/downloads/TP%2092/en/bda-thorens-tonearm-tp92.pdf",
    "confidence": "manufacturer published",
    "notes": "Manual table visually cross-checked; use model/length-specific geometry. Source dimensions are preserved rather than silently reconciled. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "11 (PDF page; technical table)"
  },
  {
    "id": "research-tonearm-thorens-tp-160-9-inch",
    "kind": "tonearm",
    "brand": "Thorens",
    "model": "TP 160 (9 inch)",
    "aliases": [],
    "specs": {
      "nominal_length_in": 9,
      "bearing_type": "Vertical knife-edge; horizontal ball bearings",
      "headshell": "SME bayonet; standard aluminium headshell or integrated pickup",
      "vta_adjustment": "Threaded adjustment",
      "azimuth_adjustment": "Rotatable headshell",
      "balance_type": "Static"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-thorens",
    "source_url": "https://www.thorens.com/en/products/thorens-tonearm-tp-160.html",
    "confidence": "manufacturer published",
    "notes": "Maker describes effective mass as headshell-dependent but gives no scalar on this product page. Do not infer a number from cartridge or total arm weight. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-graham-engineering-phantom-iii-9-inch",
    "kind": "tonearm",
    "brand": "Graham Engineering",
    "model": "Phantom III 9 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 235,
      "pivot_to_spindle_mm": 217.4,
      "overhang_mm": 17.6,
      "effective_mass_g": 11.5,
      "cartridge_weight_range_g": "5–18",
      "bearing_type": "Unipivot with Magneglide magnetic stabilisation",
      "armboard_mount": "SME",
      "signal_connection": "Five-pin DIN",
      "arm_tube_material": "Titanium"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-graham",
    "source_url": "https://graham-engineering.com/products/tonearms/phantom-iii/",
    "confidence": "manufacturer published",
    "notes": "Model-specific maker technical table; armwand length variants are separate, cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-graham-engineering-phantom-iii-10-inch",
    "kind": "tonearm",
    "brand": "Graham Engineering",
    "model": "Phantom III 10 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 246.8,
      "pivot_to_spindle_mm": 230.1,
      "overhang_mm": 16.7,
      "effective_mass_g": 12,
      "cartridge_weight_range_g": "5–18",
      "bearing_type": "Unipivot with Magneglide magnetic stabilisation",
      "armboard_mount": "SME",
      "signal_connection": "Five-pin DIN",
      "arm_tube_material": "Titanium"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-graham",
    "source_url": "https://graham-engineering.com/products/tonearms/phantom-iii/",
    "confidence": "manufacturer published",
    "notes": "Model-specific maker technical table; armwand length variants are separate, cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-graham-engineering-phantom-iii-12-inch",
    "kind": "tonearm",
    "brand": "Graham Engineering",
    "model": "Phantom III 12 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 308.8,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 13.2,
      "effective_mass_g": 14,
      "cartridge_weight_range_g": "5–18",
      "bearing_type": "Unipivot with Magneglide magnetic stabilisation",
      "armboard_mount": "SME",
      "signal_connection": "Five-pin DIN",
      "arm_tube_material": "Titanium"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-graham",
    "source_url": "https://graham-engineering.com/products/tonearms/phantom-iii/",
    "confidence": "manufacturer published",
    "notes": "Model-specific maker technical table; armwand length variants are separate, cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-graham-engineering-phantom-iii-se-9-inch",
    "kind": "tonearm",
    "brand": "Graham Engineering",
    "model": "Phantom III SE 9 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 235,
      "pivot_to_spindle_mm": 217.4,
      "overhang_mm": 17.6,
      "effective_mass_g": 11.5,
      "cartridge_weight_range_g": "5–18",
      "bearing_type": "Unipivot with Magneglide magnetic stabilisation",
      "armboard_mount": "SME",
      "signal_connection": "Five-pin DIN",
      "arm_tube_material": "Titanium"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-graham",
    "source_url": "https://graham-engineering.com/products/tonearms/phantom-iii-se/",
    "confidence": "manufacturer published",
    "notes": "Model-specific maker technical table; armwand length variants are separate, cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-graham-engineering-phantom-iii-se-10-inch",
    "kind": "tonearm",
    "brand": "Graham Engineering",
    "model": "Phantom III SE 10 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 246.8,
      "pivot_to_spindle_mm": 230.1,
      "overhang_mm": 16.7,
      "effective_mass_g": 12,
      "cartridge_weight_range_g": "5–18",
      "bearing_type": "Unipivot with Magneglide magnetic stabilisation",
      "armboard_mount": "SME",
      "signal_connection": "Five-pin DIN",
      "arm_tube_material": "Titanium"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-graham",
    "source_url": "https://graham-engineering.com/products/tonearms/phantom-iii-se/",
    "confidence": "manufacturer published",
    "notes": "Model-specific maker technical table; armwand length variants are separate, cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-graham-engineering-phantom-iii-se-12-inch",
    "kind": "tonearm",
    "brand": "Graham Engineering",
    "model": "Phantom III SE 12 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 308.8,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 13.2,
      "effective_mass_g": 14,
      "cartridge_weight_range_g": "5–18",
      "bearing_type": "Unipivot with Magneglide magnetic stabilisation",
      "armboard_mount": "SME",
      "signal_connection": "Five-pin DIN",
      "arm_tube_material": "Titanium"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-graham",
    "source_url": "https://graham-engineering.com/products/tonearms/phantom-iii-se/",
    "confidence": "manufacturer published",
    "notes": "Model-specific maker technical table; armwand length variants are separate, cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-graham-engineering-phantom-elite-9-inch",
    "kind": "tonearm",
    "brand": "Graham Engineering",
    "model": "Phantom Elite 9 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 235,
      "pivot_to_spindle_mm": 217.4,
      "overhang_mm": 17.6,
      "effective_mass_g": 11.5,
      "cartridge_weight_range_g": "5–18",
      "bearing_type": "Unipivot with Magneglide magnetic stabilisation",
      "armboard_mount": "SME",
      "signal_connection": "Five-pin DIN"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-graham",
    "source_url": "https://graham-engineering.com/products/tonearms/phantom-elite/",
    "confidence": "manufacturer published",
    "notes": "Model-specific maker technical table; armwand length variants are separate, cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-graham-engineering-phantom-elite-10-inch",
    "kind": "tonearm",
    "brand": "Graham Engineering",
    "model": "Phantom Elite 10 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 246.8,
      "pivot_to_spindle_mm": 230.1,
      "overhang_mm": 16.7,
      "effective_mass_g": 12,
      "cartridge_weight_range_g": "5–18",
      "bearing_type": "Unipivot with Magneglide magnetic stabilisation",
      "armboard_mount": "SME",
      "signal_connection": "Five-pin DIN"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-graham",
    "source_url": "https://graham-engineering.com/products/tonearms/phantom-elite/",
    "confidence": "manufacturer published",
    "notes": "Model-specific maker technical table; armwand length variants are separate, cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-graham-engineering-phantom-elite-12-inch",
    "kind": "tonearm",
    "brand": "Graham Engineering",
    "model": "Phantom Elite 12 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 308.8,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 13.2,
      "effective_mass_g": 14,
      "cartridge_weight_range_g": "5–18",
      "bearing_type": "Unipivot with Magneglide magnetic stabilisation",
      "armboard_mount": "SME",
      "signal_connection": "Five-pin DIN"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-graham",
    "source_url": "https://graham-engineering.com/products/tonearms/phantom-elite/",
    "confidence": "manufacturer published",
    "notes": "Model-specific maker technical table; armwand length variants are separate, cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-graham-engineering-phantom-platinum-10-inch",
    "kind": "tonearm",
    "brand": "Graham Engineering",
    "model": "Phantom Platinum 10 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 246.8,
      "pivot_to_spindle_mm": 230.1,
      "overhang_mm": 16.7,
      "effective_mass_g": 12,
      "cartridge_weight_range_g": "5–18",
      "bearing_type": "Unipivot with Magneglide magnetic stabilisation",
      "armboard_mount": "SME",
      "signal_connection": "Five-pin DIN",
      "arm_tube_material": "Carbon fibre"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-graham",
    "source_url": "https://graham-engineering.com/products/tonearms/phantom-platinum/",
    "confidence": "manufacturer published",
    "notes": "Model-specific maker technical table; armwand length variants are separate, cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-graham-engineering-phantom-platinum-12-inch",
    "kind": "tonearm",
    "brand": "Graham Engineering",
    "model": "Phantom Platinum 12 inch",
    "aliases": [],
    "specs": {
      "effective_length_mm": 308.8,
      "pivot_to_spindle_mm": 295.6,
      "overhang_mm": 13.2,
      "effective_mass_g": 14,
      "cartridge_weight_range_g": "5–18",
      "bearing_type": "Unipivot with Magneglide magnetic stabilisation",
      "armboard_mount": "SME",
      "signal_connection": "Five-pin DIN",
      "arm_tube_material": "Carbon fibre"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-graham",
    "source_url": "https://graham-engineering.com/products/tonearms/phantom-platinum/",
    "confidence": "manufacturer published",
    "notes": "Model-specific maker technical table; armwand length variants are separate, cosmetic finishes are grouped. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-glanzlab-mh-9b-2-0",
    "kind": "tonearm",
    "brand": "GLANZLAB",
    "model": "MH-9B 2.0",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "pivot_to_spindle_mm": 214,
      "overhang_mm": 15,
      "offset_angle_deg": 23,
      "cartridge_headshell_weight_range_g": "11–28",
      "balance_type": "Static"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-glanz",
    "source_url": "https://glanz1.com/e/tonearm/btype.html",
    "confidence": "manufacturer published",
    "notes": "Manufacturer table’s Practical Length is base/pivot to platter centre. Weight limits explicitly include headshell. No scalar effective mass is published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-glanzlab-mh-10b-2-0",
    "kind": "tonearm",
    "brand": "GLANZLAB",
    "model": "MH-10B 2.0",
    "aliases": [],
    "specs": {
      "effective_length_mm": 254,
      "pivot_to_spindle_mm": 239,
      "overhang_mm": 15,
      "offset_angle_deg": 22,
      "cartridge_headshell_weight_range_g": "11–26",
      "balance_type": "Static"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-glanz",
    "source_url": "https://glanz1.com/e/tonearm/btype.html",
    "confidence": "manufacturer published",
    "notes": "Manufacturer table’s Practical Length is base/pivot to platter centre. Weight limits explicitly include headshell. No scalar effective mass is published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-glanzlab-mh-9bt-2-0",
    "kind": "tonearm",
    "brand": "GLANZLAB",
    "model": "MH-9Bt 2.0",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "pivot_to_spindle_mm": 214,
      "overhang_mm": 15,
      "offset_angle_deg": 23,
      "cartridge_headshell_weight_range_g": "16–43",
      "balance_type": "Static"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-glanz",
    "source_url": "https://glanz1.com/e/tonearm/bttype.html",
    "confidence": "manufacturer published",
    "notes": "Manufacturer table’s Practical Length is base/pivot to platter centre. Weight limits explicitly include headshell. No scalar effective mass is published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-glanzlab-mh-10bt-2-0",
    "kind": "tonearm",
    "brand": "GLANZLAB",
    "model": "MH-10Bt 2.0",
    "aliases": [],
    "specs": {
      "effective_length_mm": 254,
      "pivot_to_spindle_mm": 239,
      "overhang_mm": 15,
      "offset_angle_deg": 22,
      "cartridge_headshell_weight_range_g": "14–40",
      "balance_type": "Static"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-glanz",
    "source_url": "https://glanz1.com/e/tonearm/bttype.html",
    "confidence": "manufacturer published",
    "notes": "Manufacturer table’s Practical Length is base/pivot to platter centre. Weight limits explicitly include headshell. No scalar effective mass is published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-glanzlab-mh-900s",
    "kind": "tonearm",
    "brand": "GLANZLAB",
    "model": "MH-900S",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "pivot_to_spindle_mm": 214,
      "overhang_mm": 15,
      "offset_angle_deg": 23,
      "cartridge_headshell_weight_range_g": "16–47",
      "balance_type": "Static"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-glanz",
    "source_url": "https://glanz1.com/e/tonearm/stype.html",
    "confidence": "manufacturer published",
    "notes": "Manufacturer table’s Practical Length is base/pivot to platter centre. Weight limits explicitly include headshell. No scalar effective mass is published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-glanzlab-mh-1000s",
    "kind": "tonearm",
    "brand": "GLANZLAB",
    "model": "MH-1000S",
    "aliases": [],
    "specs": {
      "effective_length_mm": 254,
      "pivot_to_spindle_mm": 239,
      "overhang_mm": 15,
      "offset_angle_deg": 22,
      "cartridge_headshell_weight_range_g": "15–46",
      "balance_type": "Static"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-glanz",
    "source_url": "https://glanz1.com/e/tonearm/stype.html",
    "confidence": "manufacturer published",
    "notes": "Manufacturer table’s Practical Length is base/pivot to platter centre. Weight limits explicitly include headshell. No scalar effective mass is published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-glanzlab-mh-1200s",
    "kind": "tonearm",
    "brand": "GLANZLAB",
    "model": "MH-1200S",
    "aliases": [],
    "specs": {
      "effective_length_mm": 305,
      "pivot_to_spindle_mm": 290,
      "overhang_mm": 15,
      "offset_angle_deg": 20,
      "cartridge_headshell_weight_range_g": "15–43",
      "balance_type": "Static"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-glanz",
    "source_url": "https://glanz1.com/e/tonearm/stype.html",
    "confidence": "manufacturer published",
    "notes": "Manufacturer table’s Practical Length is base/pivot to platter centre. Weight limits explicitly include headshell. No scalar effective mass is published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-glanzlab-mh-10sus",
    "kind": "tonearm",
    "brand": "GLANZLAB",
    "model": "MH-10SUS",
    "aliases": [],
    "specs": {
      "effective_length_mm": 254,
      "pivot_to_spindle_mm": 239,
      "overhang_mm": 15,
      "offset_angle_deg": 22,
      "cartridge_headshell_weight_range_g": "14–46",
      "balance_type": "Static"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-glanz",
    "source_url": "https://glanz1.com/e/tonearm/premium_sus.html",
    "confidence": "manufacturer published",
    "notes": "Manufacturer table’s Practical Length is base/pivot to platter centre. Weight limits explicitly include headshell. No scalar effective mass is published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-glanzlab-mh-12sus",
    "kind": "tonearm",
    "brand": "GLANZLAB",
    "model": "MH-12SUS",
    "aliases": [],
    "specs": {
      "effective_length_mm": 305,
      "pivot_to_spindle_mm": 290,
      "overhang_mm": 15,
      "offset_angle_deg": 20,
      "cartridge_headshell_weight_range_g": "12–41",
      "balance_type": "Static"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-glanz",
    "source_url": "https://glanz1.com/e/tonearm/premium_sus.html",
    "confidence": "manufacturer published",
    "notes": "Manufacturer table’s Practical Length is base/pivot to platter centre. Weight limits explicitly include headshell. No scalar effective mass is published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-glanzlab-mh-12-katana",
    "kind": "tonearm",
    "brand": "GLANZLAB",
    "model": "MH-12 KATANA",
    "aliases": [],
    "specs": {
      "effective_length_mm": 305,
      "pivot_to_spindle_mm": 290,
      "overhang_mm": 15,
      "offset_angle_deg": 20,
      "cartridge_headshell_weight_range_g": "13–44",
      "balance_type": "Static"
    },
    "fit": [],
    "claims": [],
    "source": "tonearms-glanz",
    "source_url": "https://glanz1.com/e/tonearm/premium_katana.html",
    "confidence": "manufacturer published",
    "notes": "Manufacturer table’s Practical Length is base/pivot to platter centre. Weight limits explicitly include headshell. No scalar effective mass is published here. A complete-assembly scalar effective mass is not supplied for automatic resonance input. Checked 24 November 2026; no cartridge interchangeability is asserted."
  },
  {
    "id": "research-tonearm-linn-ekos-1996-sheet",
    "kind": "tonearm",
    "brand": "Linn",
    "model": "Ekos (1996 sheet)",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "overhang_mm": 18,
      "effective_mass_g": 11.5,
      "cartridge_weight_range_g": "3–9",
      "tracking_force_range_g": "0–3"
    },
    "fit": [],
    "claims": [
      {
        "type": "Historical manufacturer label discrepancy",
        "value": "Sheet lists pivot-to-stylus 229 mm and separately labels 211 mm as effective length. Stored effective length uses the explicit pivot-to-stylus definition; the conflicting 211 mm label is retained here. No revision equivalence is assumed.",
        "source": "Linn original information sheet",
        "url": "https://docs.linn.co.uk/wiki/images/0/08/Ekos_info.pdf"
      }
    ],
    "source": "tonearms-linn-archive",
    "source_url": "https://docs.linn.co.uk/wiki/images/0/08/Ekos_info.pdf",
    "confidence": "historical manufacturer information",
    "notes": "Historical model/edition only; not automatically the current Ekos SE or later Akito revision. Original sheet visually verified. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "1 (PDF page)"
  },
  {
    "id": "research-tonearm-linn-ittok-lvii",
    "kind": "tonearm",
    "brand": "Linn",
    "model": "Ittok LVII",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "overhang_mm": 18,
      "effective_mass_g": 11.5,
      "cartridge_weight_range_g": "2–10 main counterweight; 5.5–15 with subweight"
    },
    "fit": [],
    "claims": [
      {
        "type": "Unusual historical tracking-force text",
        "value": "Sheet prints stylus pressure range as “0.3g in 0.1g steps”. This is retained as printed and not silently expanded to a 0–3 g range.",
        "source": "Linn original information sheet",
        "url": "https://docs.linn.co.uk/wiki/images/3/36/Ittok_info.pdf"
      }
    ],
    "source": "tonearms-linn-archive",
    "source_url": "https://docs.linn.co.uk/wiki/images/3/36/Ittok_info.pdf",
    "confidence": "historical manufacturer information",
    "notes": "Historical model/edition only; not automatically the current Ekos SE or later Akito revision. Original sheet visually verified. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "1 (PDF page)"
  },
  {
    "id": "research-tonearm-linn-akito-original-release",
    "kind": "tonearm",
    "brand": "Linn",
    "model": "Akito (original release)",
    "aliases": [],
    "specs": {
      "effective_length_mm": 229,
      "overhang_mm": 18,
      "effective_mass_g": 10,
      "cartridge_weight_range_g": "2–10",
      "tracking_force_range_g": "0–3"
    },
    "fit": [],
    "claims": [
      {
        "type": "Historical manufacturer label discrepancy",
        "value": "Sheet lists pivot-to-stylus 229 mm and separately labels 211 mm as effective length. Stored effective length uses the explicit pivot-to-stylus definition; the conflicting 211 mm label is retained here. No revision equivalence is assumed.",
        "source": "Linn original information sheet",
        "url": "https://docs.linn.co.uk/wiki/images/3/3b/Akito_info.pdf"
      }
    ],
    "source": "tonearms-linn-archive",
    "source_url": "https://docs.linn.co.uk/wiki/images/3/3b/Akito_info.pdf",
    "confidence": "historical manufacturer information",
    "notes": "Historical model/edition only; not automatically the current Ekos SE or later Akito revision. Original sheet visually verified. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "2 (PDF page)"
  },
  {
    "id": "research-tonearm-linn-basik-lvx",
    "kind": "tonearm",
    "brand": "Linn",
    "model": "Basik LVX",
    "aliases": [],
    "specs": {
      "effective_length_mm": 230,
      "overhang_mm": 18,
      "effective_mass_g": 12,
      "cartridge_weight_range_g": "2–10"
    },
    "fit": [],
    "claims": [
      {
        "type": "Unusual historical tracking-force text",
        "value": "Sheet prints stylus pressure range as “0.3g in 0.1g steps”. This is retained as printed and not silently expanded to a 0–3 g range.",
        "source": "Linn original information sheet",
        "url": "https://docs.linn.co.uk/wiki/images/7/72/Basik_arm_info.PDF"
      }
    ],
    "source": "tonearms-linn-archive",
    "source_url": "https://docs.linn.co.uk/wiki/images/7/72/Basik_arm_info.PDF",
    "confidence": "historical manufacturer information",
    "notes": "Historical model/edition only; not automatically the current Ekos SE or later Akito revision. Original sheet visually verified. Nominal manufacturer effective mass; confirm the installed headshell/counterweight configuration. Checked 24 November 2026; no cartridge interchangeability is asserted.",
    "source_page": "1 (PDF page)"
  }
]);
})();
