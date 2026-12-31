// The source of truth for every visible UI string. Another language is a copy of this object
// that `satisfies Record<Key, string>`, so a missing key fails the typecheck.
// Keys under `client.` are also used by the browser scripts; the page ships them as JSON.
export const es = {
  'meta.og_image_alt': 'Logo de eslojusto.es: una hoja con una pestaña naranja.',

  'footer.note':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Las cifras siguen el Estatuto de los Trabajadores y la guía del CGPJ (v0.6, julio de 2026).',
  'footer.note_rental':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Las cifras siguen la Ley de Arrendamientos Urbanos (Ley 29/1994), la Ley 12/2023 y el IRAV y el IPC del INE.',
  'footer.note_employment':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Las cifras siguen el Estatuto de los Trabajadores, el Real Decreto 723/2026 y los reales decretos del SMI de cada año.',
  'footer.note_household':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Las cifras siguen el Real Decreto 1620/2011, el Real Decreto-ley 16/2022 y los reales decretos del SMI de cada año.',
  'footer.note_general':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Cada cifra lleva la norma de la que sale.',
  'footer.note_insurance':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Las fechas siguen la Ley de Contrato de Seguro (Ley 50/1980) y la Ley 22/2007, de comercialización a distancia de servicios financieros.',
  'footer.note_credit':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Las cifras siguen la Ley 16/2011 y el Real Decreto-ley 44/2026, de contratos de crédito al consumo, y los tipos medios que publica el Banco de España.',
  'footer.note_bills':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Las cifras siguen las tablas oficiales de la luz, el Real Decreto 88/2026, la Ley 11/2022 y el texto refundido de consumidores.',
  'footer.note_mortgage':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Las cifras siguen la Ley 5/2019, de contratos de crédito inmobiliario, la Ley 41/2007 y la ley del impuesto de actos jurídicos documentados; lo que depende de un juez va siempre aparte.',
  'footer.note_benefit':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Las cifras del paro siguen la Ley General de la Seguridad Social (arts. 262 a 277) y el IPREM; las del finiquito, el Estatuto de los Trabajadores y la guía del CGPJ (v0.6, julio de 2026).',
  'footer.nav': 'Información legal',
  'footer.legal_notice': 'Aviso legal',
  'footer.privacy': 'Privacidad',

  'header.language': 'Idioma',

  'breadcrumb.label': 'Estás en',
  'breadcrumb.home': 'Inicio',

  'rent_indices.title': 'IRAV e IPC para el alquiler: {mes}',
  'rent_indices.description':
    'El IRAV de {mes} es del {irav} y el IPC, del {ipc}. Cada mes desde noviembre de 2024, con su día de publicación y el enlace al INE.',
  'rent_indices.h1': 'IRAV e IPC de cada mes',
  'rent_indices.lead':
    'Los índices que marcan cuánto puede subir tu alquiler cada año, con el día en que el INE publicó cada cifra. El IRAV sale cada mes junto con el IPC definitivo.',
  'rent_indices.checked': 'Cifras comprobadas el {fecha}',
  'rent_indices.sources': 'Fuentes',
  'rent_indices.source_irav': 'IRAV (INE)',
  'rent_indices.source_ipc': 'IPC (INE)',
  'rent_indices.source_igc': 'IGC (INE)',
  'rent_indices.who': 'Quién está detrás',

  'rent_indices.latest': 'Último dato: IRAV e IPC de {mes}',
  'rent_indices.latest_irav': 'IRAV de {mes}',
  'rent_indices.latest_ipc': 'IPC de {mes}, definitivo',
  'rent_indices.latest_flash': 'IPC de {mes}, adelantado',
  'rent_indices.latest_igc': 'IGC de {mes}',
  'rent_indices.published_on': 'Publicado el {fecha}',
  'rent_indices.next':
    'El IRAV de {mes} saldrá con el IPC definitivo de ese mes, normalmente hacia mediados del mes siguiente.',

  'rent_indices.table_title': 'Cada mes desde noviembre de 2024',
  'rent_indices.table_lead':
    'Variación anual de cada índice. Debajo de cada cifra, el día en que la publicó el INE, con el enlace a la fuente.',
  'rent_indices.caption':
    'IRAV, IPC e IGC por mes, en variación anual, con el día en que el INE publicó cada cifra',
  'rent_indices.col_month': 'Mes',
  'rent_indices.col_irav': 'IRAV',
  'rent_indices.col_ipcFlash': 'IPC adelantado',
  'rent_indices.col_ipc': 'IPC definitivo',
  'rent_indices.col_igc': 'IGC',
  'rent_indices.cell_published': 'publicado el',
  'rent_indices.cell_pending': 'Pendiente',
  'rent_indices.note_flash':
    'El IPC adelantado es una estimación que el INE da al final de cada mes; el definitivo llega unas dos semanas después y a veces cambia una décima. El IRAV no tiene adelantado.',
  'rent_indices.note_igc':
    'El INE publica el IGC tal como sale de su fórmula, y a menudo es negativo. Para revisar un precio con él, la Ley 2/2015 lo deja entre el {min} y el {max}: si es negativo, la revisión es del {min}, y si pasa del {max}, se toma el {max}.',

  'rent_indices.caps_title': 'Cuánto puede subir tu alquiler cada año',
  'rent_indices.caps_lead':
    'Si tu contrato es del 1 de abril de 2015 o posterior, tu alquiler solo puede subir si el contrato lo dice, y una vez al año: el día en que se cumple cada año de contrato. Sube según el índice que pacta el contrato, sin pasar del tope legal de ese momento. Estos son los topes de los contratos de vivienda desde el 6 de marzo de 2019:',
  'rent_indices.cap.ipc.when': 'Del 06-03-2019 al 30-03-2022',
  'rent_indices.cap.ipc.rule': 'El IPC.',
  'rent_indices.cap.igc.when': 'Del 31-03-2022 al 31-12-2023',
  'rent_indices.cap.igc.rule':
    'El IGC (como mucho un 2 %), o el IPC si es más bajo. Un nuevo pacto podía cambiar el IGC por otra subida. Si tu casero es gran tenedor (más de diez inmuebles de uso residencial o más de 1.500 m² de uso residencial), la subida no puede pasar del IGC aunque pactarais otra subida.',
  'rent_indices.cap.three.when': 'En 2024',
  'rent_indices.cap.three.rule':
    'Un 3 %, o el IPC si es más bajo. Un nuevo pacto podía cambiar el 3 % por otra subida. Si tu casero es gran tenedor, la subida no puede pasar del 3 % aunque pactarais otra subida. Desde el 26-05-2023 es gran tenedor quien tiene más de diez inmuebles de uso residencial o más de 1.500 m² de uso residencial, y en una zona de mercado tensionado declarada la comunidad autónoma puede bajarlo a cinco o más inmuebles de uso residencial en esa zona.',
  'rent_indices.cap.irav.when': 'Desde el 01-01-2025',
  'rent_indices.cap.irav.when_until': 'Del 01-01-2025 al {hasta}',
  'rent_indices.cap.irav.rule':
    'En los contratos desde el 26-05-2023, el IRAV o el IPC, el más bajo; en los anteriores, el IPC.',
  'rent_indices.cap.two.when': 'Desde el {desde}',
  'rent_indices.cap.two.rule':
    'El IRAV en todos los contratos. Y hasta el 31-12-2027, sin nuevo pacto, como mucho un 2 %. Y si tu renta supera el límite de precio que le sea aplicable según el sistema de índices de referencia, no cabe ninguna subida.',
  'rent_indices.large_landlord_source':
    'art. 3.k (Ley 12/2023, de 24 de mayo, por el derecho a la vivienda)',
  'rent_indices.reference_index':
    'Sistema Estatal de Referencia del Precio del Alquiler de Vivienda (Ministerio de Vivienda)',
  'rent_indices.status.pending_validation':
    'Estado a {fecha}: el {norma} rige desde el {desde} y está pendiente de convalidación. El Congreso tiene que votarlo en los 30 días siguientes a su promulgación; si no lo convalida, queda derogado.',
  'rent_indices.status.in_force':
    'Estado a {fecha}: el Congreso convalidó el {norma}; el acuerdo se publicó el {estado}.',
  'rent_indices.status.repealed':
    'Estado a {fecha}: el Congreso derogó el {norma}; el acuerdo se publicó el {estado}. Su tope del 2 % ya no se aplica.',
  'rent_indices.status_short.pending_validation': 'pendiente de que el Congreso lo convalide',
  'rent_indices.status_short.in_force': 'convalidado por el Congreso',
  'rent_indices.status_short.repealed': 'derogado por el Congreso',
  'rent_indices.now':
    'Con el último IRAV ({irav}) y mientras rija el {norma}, el tope sin nuevo pacto es el {tope}: el más bajo de los dos. Y si tu renta supera el límite de precio que le sea aplicable según el sistema de índices de referencia, no cabe ninguna subida.',
  'rent_indices.repealed':
    'Decretos con el mismo tope del 2 % que el Congreso derogó: {lista}. Una subida de esos días es un caso dudoso.',
  'rent_indices.repealed_item': 'el {norma}, que rigió {periodo}',
  'rent_indices.span.since': 'desde el {desde}',
  'rent_indices.span.day': 'el {dia}',
  'rent_indices.span.day_uncertain': 'el {dia} (o hasta el {dudoso})',
  'rent_indices.span.range': 'del {desde} al {hasta}',
  'rent_indices.span.range_uncertain': 'del {desde} hasta el {hasta} o el {dudoso}',
  'rent_indices.notice':
    'La renta nueva se paga desde el mes siguiente a que te avisen por escrito (art. 18.2 LAU).',

  'rent_indices.example_title': 'Un ejemplo',
  'rent_indices.example_label': 'Ejemplo.',
  'rent_indices.example':
    'Pagas {renta} al mes por un contrato de 2024 que se actualiza con el IRAV. El {dia} se cumple un año más de contrato, y ese día el último IRAV publicado es el de {mes}: {irav}, publicado el {publicado}. Tu renta puede pasar a {maximo} como mucho.',
  'rent_indices.example_later':
    'Si se cumpliera el {dia}, sin nuevo pacto el tope sería el 2 %, o el IRAV si fuera más bajo, mientras rija el {norma}: {maximo} como mucho. Y si tu vivienda estuviera en una zona de mercado tensionado y esos {renta} superaran el límite de precio que fija allí el sistema de índices de referencia, la renta no podría subir.',

  'rent_indices.check_title': 'Comprueba tu subida',
  'rent_indices.check':
    'Revisa si tu casero te ha subido la renta más de lo que permite la ley, con la fecha de tu contrato y el índice de cada mes.',
  'rent_indices.check_link': 'Revisar mi alquiler',

  'rent_indices.faq': 'Preguntas frecuentes',
  'rent_indices.faq.what_is_irav': '¿Qué es el IRAV?',
  'rent_indices.faq.what_is_irav_answer':
    'Es el índice que el INE publica cada mes para limitar la subida anual del alquiler de vivienda (disposición adicional 11.ª de la LAU). Es el valor más bajo entre el IPC, el IPC subyacente y una media que acerca el resultado al 2 %. Sirve de tope desde el 1 de enero de 2025.',
  'rent_indices.faq.which_month': '¿Qué mes cuenta para subir mi alquiler?',
  'rent_indices.faq.which_month_answer':
    'El último publicado el día en que se cumple cada año de contrato, no el del mes de ese día (art. 18.1 LAU). Si tu contrato cumple años el {dia}, cuenta el IRAV de {mes}, publicado el {publicado}.',
  'rent_indices.faq.irav_or_ipc': '¿Me toca el IRAV o el IPC?',
  'rent_indices.faq.irav_or_ipc_answer':
    'Depende de cuándo empezó tu contrato y de cuándo se cumple el año. Desde 2025, en los contratos desde el 26 de mayo de 2023 el tope es el IRAV o el IPC, el más bajo; en los anteriores, el IPC. {decreto}',
  'rent_indices.faq.decree_live':
    'Desde el {desde}, el {norma} pone el IRAV para todos ({estado}).',
  'rent_indices.faq.decree_repealed':
    'El {norma} lo puso para todos {periodo}, pero el Congreso lo derogó.',
  'rent_indices.faq.flash': '¿Cuenta el IPC adelantado?',
  'rent_indices.faq.flash_answer':
    'El INE da una estimación del IPC al final de cada mes y el dato definitivo unas dos semanas después. La ley habla del último índice publicado sin aclarar si el adelantado cuenta, por eso aquí ves los dos. El IRAV no tiene adelantado: sale con el IPC definitivo.',
  'rent_indices.faq.no_clause': '¿Me pueden subir el alquiler si el contrato no dice nada?',
  'rent_indices.faq.no_clause_answer':
    'No, si tu contrato es del 1 de abril de 2015 o posterior: sin una cláusula de actualización, la renta no se actualiza (art. 18.1 LAU). Si la cláusula dice que se actualiza pero no con qué índice, se usa el IGC, salvo mientras rige un decreto que pone el IRAV: {decretos}. En los contratos anteriores al 1 de abril de 2015, con la redacción de 1994 o la de la Ley 4/2013, la ley actualiza la renta con el IPC aunque el contrato no lo diga.',
  'rent_indices.faq.no_clause_item': 'el {norma} {periodo}, {estado}',
  'rent_indices.faq.igc_negative': '¿Por qué el IGC sale negativo?',
  'rent_indices.faq.igc_negative_answer':
    'El INE publica el IGC tal como sale de su fórmula, que compara los precios de España con los de la zona euro. Para revisar un precio con él, la Ley 2/2015 lo deja entre el 0 % y el 2 %: si es negativo, la revisión es del 0 %.',

  'rent_indices.dataset_name': 'IRAV, IPC e IGC de cada mes',
  'rent_indices.dataset_description':
    'Variación anual del Índice de Referencia de Arrendamientos de Vivienda (IRAV), del Índice de Precios de Consumo (IPC, adelantado y definitivo) y del Índice de Garantía de Competitividad (IGC) de cada mes desde noviembre de 2024, con el día en que el INE publicó cada cifra.',

  'home.title': 'Calcula tu finiquito y comprueba si es justo · eslojusto.es',
  'home.description':
    'Calcula el mínimo legal de tu finiquito y compáralo con lo que te pagan, partida por partida y con el artículo de cada cifra. Todo en tu dispositivo.',
  'home.h1': 'Comprueba si te pagan lo justo',
  'home.lead':
    'eslojusto.es pone lo que te pagan o te cobran al lado de lo que marca la ley, cifra a cifra y con el artículo del que sale cada una.',
  'home.note':
    'Lo que escribes no sale de tu dispositivo. Se mide qué pasos usas, sin cookies y sin identificarte.',
  'home.note_documents':
    'Lo que escribes no sale de tu dispositivo, y un documento que subas se lee en la Unión Europea y no se guarda. Se mide qué pasos usas, sin cookies y sin identificarte.',
  'home.group_work': 'Trabajo',
  'home.group_housing': 'Vivienda',
  'home.group_money': 'Dinero',
  'home.review': 'Revisar',
  'home.final_pay_situation': 'Te vas o te echan: comprueba cada partida',
  'home.benefit_situation': 'Te quedas sin trabajo: cuánto cobrarías y durante cuánto tiempo',
  'home.contract_situation': 'Tienes un contrato o una oferta: cada condición frente a la ley',
  'home.rent_situation': 'Vives de alquiler: lo que te cobran frente a lo que permite la ley',
  'home.mortgage': 'Hipoteca',
  'home.credit': 'Financiación',
  'home.insurance': 'Seguros',
  'home.insurance_situation': 'Renuevas tu seguro de hogar o de coche: sus plazos frente a la ley',
  'home.mortgage_situation': 'Tienes una hipoteca: sus gastos y comisiones frente a la ley',
  'home.credit_situation': 'Tienes un préstamo o una tarjeta: su TAE y sus plazos frente a la ley',
  'home.bills': 'Facturas',
  'home.bills_situation': 'Tu factura de la luz o tu baja del móvil: lo cobrado frente a la norma',
  'home.bills_citation': 'Real Decreto 88/2026 · Ley 11/2022',
  'home.final_pay': 'Finiquito',
  'home.final_pay_citation': 'Estatuto de los Trabajadores · guía del CGPJ v0.6',
  'home.benefit': 'Paro',
  'home.benefit_citation': 'Ley General de la Seguridad Social · cuantías del SEPE 2026',
  'home.contract': 'Contrato de trabajo',
  'home.rent': 'Alquiler',
  'home.rent_indices': 'IRAV e IPC de cada mes',

  'final_pay.title': 'Calcular finiquito 2026: compáralo con el mínimo legal',
  'final_pay.description':
    'Calcula tu finiquito por despido, baja voluntaria o fin de contrato frente al mínimo legal: vacaciones, pagas extra, indemnización y preaviso. Y tu paro.',
  'final_pay.h1': 'Calcula tu finiquito',
  'final_pay.lead':
    'Calcula el mínimo legal de tu finiquito por despido, baja voluntaria o fin de contrato y compáralo con lo que te ofrece la empresa.',
  'final_pay.no_js':
    'La revisión necesita JavaScript. Se hace entera en tu dispositivo y lo que escribes no sale de él.',
  'tabs.nav': 'Secciones',
  'section.cause': 'Causa',
  'section.dates': 'Fechas',
  'section.salary': 'Salario',
  'section.holidays': 'Vacaciones y paro',
  'section.settlement': 'Tu finiquito',
  'section.result': 'Resultado',

  'form.aria': 'Revisión del finiquito',
  'form.back': 'Atrás',
  'form.next': 'Siguiente',
  'form.review': 'Revisar',
  'form.yes': 'Sí',
  'form.no': 'No',

  'cause.question': '¿Cómo terminó tu contrato?',
  'cause.help': 'Mira la carta de tu empresa.',
  'cause.resignation': 'Baja voluntaria (dimisión)',
  'cause.resignation_hint': 'Te vas por decisión propia.',
  'cause.fixed_term_end': 'Fin de contrato temporal',
  'cause.fixed_term_end_hint': 'Llega su fecha de fin.',
  'cause.objective_dismissal': 'Despido objetivo',
  'cause.objective_dismissal_hint': 'Causas económicas u otras.',
  'cause.collective_dismissal': 'Despido colectivo (ERE)',
  'cause.collective_dismissal_hint': 'Por un ERE de tu empresa.',
  'cause.unfair_dismissal': 'Despido improcedente',
  'cause.unfair_dismissal_hint': 'Reconocido o declarado así.',
  'cause.disciplinary_dismissal': 'Despido disciplinario',
  'cause.disciplinary_dismissal_hint': 'Alegan una falta grave.',
  'cause.unknown': 'No lo sé',
  'cause.unknown_hint': 'Está en la carta y en el certificado de empresa.',

  'fixed_term.question': '¿Qué tipo de contrato temporal tenías?',
  'fixed_term.help': 'Lo pone tu contrato, arriba.',
  'fixed_term.production_circumstances': 'Eventual',
  'fixed_term.production_circumstances_hint': 'Por circunstancias de la producción.',
  'fixed_term.replacement': 'Sustitución',
  'fixed_term.replacement_hint': 'Para cubrir a otra persona.',
  'fixed_term.training': 'Formativo',
  'fixed_term.training_hint': 'De formación o de prácticas.',

  'dates.question': '¿Cuándo empezaste y cuándo acabas?',
  'dates.help':
    'Las dos fechas están en tu contrato y en la carta de baja. Si aún no te has ido, pon la prevista.',
  'dates.start': 'Fecha de alta',
  'dates.start_hint': 'Tu primer día en esta empresa.',
  'dates.end': 'Fecha de baja',
  'dates.end_hint': 'Tu último día de trabajo.',
  'situations.question': '¿Se daba alguna situación que pueda hacer nulo el despido?',
  'situations.help':
    'Como un embarazo, un permiso por nacimiento o una baja médica. Es opcional, y lo que contestes se queda en tu navegador: no se envía a ningún sitio.',
  'situations.no': 'No',
  'situations.yes': 'Sí, marcar cuáles',
  'situations.legend': 'Cuando te despidieron:',
  'situations.pregnancy': 'Estabas embarazada',
  'situations.family_leave':
    'Estabas de permiso o suspensión por nacimiento, adopción, guarda o acogimiento, riesgo en el embarazo o la lactancia, o permiso parental',
  'situations.back_from_leave':
    'Hacía menos de 12 meses que habías vuelto de un permiso por nacimiento, adopción, guarda o acogimiento',
  'situations.care_rights':
    'Habías pedido o tenías un permiso o una reducción de jornada por cuidado, una adaptación de jornada (art. 34.8 ET) o una excedencia por cuidado (art. 46.3 ET)',
  'situations.gender_violence': 'Eras víctima de violencia de género o sexual',
  'situations.sick_leave': 'Estabas de baja médica',

  'prorating.question': '¿Tus pagas extra van prorrateadas en la nómina?',
  'prorating.help':
    'Si cada nómina trae una parte de las pagas extra, van prorrateadas. Si las cobras aparte, en junio y en diciembre por ejemplo, no.',
  'salary.question': '¿Cuánto cobras?',
  'salary.help': 'En tu nómina, el bruto es lo que va antes de descuentos.',
  'salary.monthly': 'Salario bruto mensual',
  'salary.monthly_hint_yes':
    'Lo que pone tu nómina cada mes, con la parte de pagas extra incluida. Por ejemplo, 1.850,00.',
  'salary.monthly_hint_no': 'Tu bruto mensual sin las pagas extra. Por ejemplo, 1.850,00.',
  'erte.question': '¿Estabas en un ERTE cuando te despidieron?',
  'erte.help': 'Lo pone tu nómina.',
  'erte.none': 'No',
  'erte.reduced': 'Sí, con jornada reducida',
  'erte.suspended': 'Sí, con el contrato suspendido',
  'erte.unknown': 'No lo sé',
  'erte.pre_salary': 'Salario de antes del ERTE',
  'erte.pre_salary_hint': 'Bruto al mes, de un mes entero sin ERTE. Si no lo sabes, en blanco.',

  'extra_pay.question': '¿Cómo son tus pagas extra?',
  'extra_pay.help': 'Mira tu nómina de diciembre.',
  'extra_pay.count': 'Número de pagas extra',
  'extra_pay.count_hint': 'Lo normal son 2.',
  'extra_pay.amount': 'Importe de cada paga',
  'extra_pay.amount_hint': 'En bruto.',
  'extra_pay.accrual': '¿Cuándo se generan?',
  'extra_pay.accrual_hint': 'Lo dice tu convenio. Si no lo sabes, se miran las dos.',
  'extra_pay.annual': 'Anual',
  'extra_pay.semiannual': 'Semestral',
  'extra_pay.unknown': 'No lo sé',

  'holidays.question': 'Tus vacaciones',
  'notice.question': 'Tu preaviso',
  'holidays.annual': 'Vacaciones al año',
  'holidays.unit': '¿Cómo cuentas los días de vacaciones?',
  'holidays.unit_working': 'Días laborables',
  'holidays.unit_calendar': 'Días naturales',
  'holidays.week': '¿Cuántos días a la semana trabajas?',
  'holidays.week_5': '5 (de lunes a viernes)',
  'holidays.week_6': '6 (de lunes a sábado)',
  'holidays.week_other': 'Otro',
  'holidays.week_other_days': 'Días a la semana',
  'holidays.annual_hint_working':
    'La ley fija 30 naturales. La calculadora los toma como 22 laborables de lunes a viernes o 26 de lunes a sábado: es una equivalencia, no un texto de la ley.',
  'holidays.annual_hint_calendar': '30 es el mínimo de la ley.',
  'holidays.taken': 'Disfrutados este año',
  'holidays.taken_hint_working': 'Este año, en días laborables.',
  'holidays.taken_hint_calendar': 'Este año. Una semana son 7.',
  'holidays.taken_unknown': 'No lo sé',
  'holidays.notice_received': 'Días de preaviso que te dio la empresa',
  'holidays.notice_received_hint': 'Entre la carta y tu último día; en blanco, 0.',
  'holidays.agreement_notice': 'Preaviso del convenio',
  'holidays.agreement_notice_hint': 'Días. Si no lo sabes, en blanco.',
  'holidays.notice_given': 'Días que avisaste',
  'holidays.notice_given_hint': 'En blanco cuenta 0.',

  'children.question': '¿Cuántos hijos o hijas tienes a tu cargo?',
  'children.help': 'Cambia el mínimo y el máximo de tu paro.',
  'children.who':
    'Para el SEPE cuentan tus hijos e hijas menores de 26 años, o mayores con una discapacidad del 33 % o más, que viven contigo o dependen de ti y no ingresan el salario mínimo o más.',
  'children.none': 'Ninguno',
  'children.one': '1',
  'children.two': '2 o más',
  'children.not_said': 'Prefiero no decirlo',

  'other_contracts.question': '¿Has trabajado en otros sitios en los últimos 6 años?',
  'other_contracts.help':
    'Es opcional. Con sus fechas, la duración del paro se acerca más a la tuya.',
  'other_contracts.no': 'No',
  'other_contracts.yes': 'Sí, añadir fechas',
  'other_contracts.list': 'Otros trabajos',
  'other_contracts.start': 'Alta',
  'other_contracts.end': 'Baja',
  'other_contracts.add': 'Añadir otro',
  'other_contracts.remove': 'Quitar',
  'other_contracts.benefit': '¿Has cobrado paro después de alguno?',
  'other_contracts.unknown': 'No lo sé',
  'other_contracts.work_history': 'Las fechas de alta y baja salen en tu',
  'other_contracts.work_history_link': 'informe de vida laboral (sede de la Seguridad Social)',

  'figures.question': '¿Qué pone tu finiquito?',
  'figures.help': 'Copia cada importe bruto. Si una partida no aparece, en blanco.',
  'figures.pending_salary': 'Salario del mes de la baja',
  'figures.holiday_pay': 'Vacaciones no disfrutadas',
  'figures.extra_pay': 'Pagas extra',
  'figures.severance': 'Indemnización',
  'figures.employer_notice': 'Falta de preaviso',
  'figures.notice_deduction': 'Descuento por no preavisar',
  'paid.question': '¿Te han pagado ya el finiquito?',
  'paid.help': 'Si todavía no, el salario que falta lleva un interés por el retraso.',

  'result.title': 'Resultado',
  'result.lead':
    'Una hoja por partida, con lo que pone tu finiquito, el mínimo legal y de dónde sale.',
  'result.unchecked': 'Lo que esta revisión no comprueba',
  'result.summary': 'En resumen',
  'result.proposal': 'La propuesta de liquidación',
  'result.proposal_1':
    'Cuando te comunican el fin del contrato, la empresa tiene que darte una propuesta del documento de liquidación, que es el finiquito con cada partida (art. 49.2 del Estatuto de los Trabajadores).',
  'result.proposal_2':
    'Puedes pedir que alguien de la representación legal de la plantilla esté presente cuando suscribas el recibo del finiquito.',
  'result.proposal_3':
    'Un despacho laboralista, un despacho de graduado social o un sindicato pueden revisar tu caso con todos tus documentos.',
  'result.proposal_source': 'Estatuto de los Trabajadores, art. 49',
  'result.in_your_final_pay': 'En tu finiquito',
  'result.based_on_your_answer': 'Según tu dato.',
  'result.based_on_your_answer_note':
    'Esta cifra parte de una respuesta tuya que la revisión no puede comprobar.',
  'result.how_it_is_calculated': 'Cómo se calcula',
  'result.restart': 'Empezar de nuevo',
  'result.benefit': 'Tu paro (estimación)',
  'result.benefit_lead':
    'Una estimación con los datos de esta revisión. La cifra que vale es la que reconozca el SEPE.',
  'result.benefit_requirements':
    'Además hace falta estar de alta o en situación asimilada, inscribirte como demandante de empleo, suscribir el acuerdo de actividad y no tener la edad de jubilación (art. 266 LGSS). Esta revisión no lo comprueba.',
  'result.benefit_amount': 'Cuánto',
  'result.benefit_full_time':
    'Estas cifras suponen jornada completa; con jornada parcial son menores.',
  'result.benefit_duration': 'Cuánto tiempo',
  'result.benefit_contributed': 'Días cotizados',
  'result.benefit_deadline': 'Cómo y cuándo pedirlo',
  'result.benefit_deadline_text':
    'Sin inscribirte como demandante de empleo no hay paro: te das de alta en el servicio de empleo de tu comunidad y pides la prestación al SEPE en los 15 días siguientes al fin del contrato (hábiles, según el SEPE). Si tu finiquito paga vacaciones no disfrutadas, el plazo cuenta desde que terminan esos días; si lo pides tarde, pierdes los días de retraso (arts. 266 y 268 LGSS).',
  'result.benefit_work_history':
    'Tu vida laboral muestra cada alta y cada baja y los días cotizados:',
  'result.benefit_work_history_link': 'informe de tu vida laboral (sede de la Seguridad Social)',
  'result.benefit_just_cause':
    'Hay excepciones. Irte por alguno de estos motivos sí es situación legal de desempleo y, si cumples el resto de requisitos, da derecho a paro: un traslado (art. 40 ET), una modificación sustancial de tus condiciones que te perjudique (art. 41.3 ET), un incumplimiento grave de la empresa, como no pagarte o pagarte tarde una y otra vez (art. 50 ET), o la violencia de género o sexual (art. 49.1.m ET). Lo recoge el art. 267.1.a.5.º LGSS. La salida por el art. 50 la suele declarar un juzgado.',
  'result.benefit_calculation':
    'La base es la media de lo cotizado por desempleo en los últimos 180 días; aquí sale de tu salario bruto anual con las pagas extra, entre 12, dentro de las bases mínima y máxima de 2026. Se cobra el 70 % de la base los primeros 180 días y el 60 % después, con un mínimo y un máximo según tus hijos o hijas a cargo. La duración sigue la escala del art. 269.1: 360 días cotizados en los últimos 6 años dan 120 días de paro, y cada 180 más suman 60, hasta 720.',

  'guide.title': 'Cómo se calcula un finiquito',
  'guide.example': 'Ejemplo.',
  'guide.what_it_includes': 'Qué lleva el finiquito',
  'guide.difference': 'Finiquito e indemnización no son lo mismo',
  'guide.salary': 'Salario del mes de la baja',
  'guide.holidays': 'Vacaciones no disfrutadas',
  'guide.extra_pay': 'Pagas extra',
  'guide.severance': 'Indemnización según la causa',
  'guide.unfair_dismissal': 'Finiquito por despido improcedente',
  'guide.objective_dismissal': 'Finiquito por despido objetivo',
  'guide.collective_dismissal': 'Finiquito por despido colectivo (ERE)',
  'guide.fixed_term_end': 'Finiquito por fin de contrato temporal',
  'guide.resignation': 'Finiquito por baja voluntaria',
  'guide.disciplinary_dismissal': 'Finiquito por despido disciplinario',
  'guide.before_2012': 'Si empezaste antes del 12 de febrero de 2012',
  'guide.proposal': 'Firmar el finiquito como «no conforme»',
  'guide.deadlines': 'Plazos',
  'guide.unchecked': 'Lo que esta revisión no comprueba',
  'guide.benefit': 'Y el paro',
  'guide.benefit_amount': 'Cuánto paro se cobra',
  'guide.benefit_duration': 'Cuánto dura el paro',
  'guide.benefit_deadline': 'Plazo para pedir el paro',
  'guide.faq': 'Preguntas frecuentes',
  'guide.cases': 'El finiquito según la causa',
  'guide.by_seniority': 'Cuánto es el finiquito según el tiempo trabajado',
  'guide.updated': 'Actualizado: octubre de 2026',
  'guide.sources': 'Fuentes',
  'guide.source_et': 'Estatuto de los Trabajadores (BOE)',
  'guide.source_cgpj': 'guía del CGPJ v0.6',
  'guide.source_lgss': 'Ley General de la Seguridad Social (BOE)',
  'guide.source_sepe': 'cuantías del SEPE',
  'guide.who': 'Quién está detrás',

  'faq.resignation': '¿Me corresponde finiquito si pido la baja voluntaria?',
  'faq.resignation_answer':
    'Sí. El finiquito recoge lo que ya has ganado y aún no has cobrado, como el salario del último mes, las vacaciones no disfrutadas y la parte generada de las pagas extra. La dimisión no genera indemnización (art. 49.1.d ET).',
  'faq.unfair_dismissal': '¿Cuánto es la indemnización por despido improcedente?',
  'faq.unfair_dismissal_answer':
    'Son 33 días de salario por año trabajado, con un tope de 24 mensualidades (720 días), según el art. 56 ET. Si tu contrato empezó antes del 12 de febrero de 2012, el tiempo hasta el 11 de febrero de 2012 se cuenta a 45 días por año (disposición transitoria 11.ª ET). El tope sigue en 720 días, salvo que ese primer tramo ya lo supere, y nunca más de 1.260.',
  'faq.objective_dismissal': '¿Cuánto es la indemnización por despido objetivo?',
  'faq.objective_dismissal_answer':
    'Son 20 días de salario por año trabajado, con un tope de 12 mensualidades (360 días), y 15 días de preaviso (art. 53 ET). Si la empresa no da el preaviso, los días que falten se pagan.',
  'faq.collective_dismissal': '¿Cuánto es la indemnización en un despido colectivo (ERE)?',
  'faq.collective_dismissal_answer':
    'Como mínimo, la de un despido objetivo: 20 días de salario por año trabajado, con un tope de 12 mensualidades, y 15 días de preaviso (arts. 51.4 y 53.1 ET). El acuerdo del periodo de consultas puede mejorar ese mínimo (art. 51.2 ET). La revisión no conoce tu acuerdo, así que da el mínimo legal «o más, según el acuerdo del ERE».',
  'faq.daily_salary': '¿Cómo se calcula el salario diario?',
  'faq.daily_salary_answer':
    'Es tu salario bruto anual, con las pagas extra, entre 365. Así lo calcula la guía del CGPJ para las indemnizaciones.',
  'faq.erte': '¿Y si me despiden durante un ERTE?',
  'faq.erte_answer':
    'La indemnización debería calcularse con el salario completo de antes del ERTE, no con el de tus últimas nóminas. Con jornada reducida, con el de antes de la reducción (STS 678/2018, de 27 de junio); con el contrato suspendido, con lo cobrado en los meses trabajados (STS 638/2022, de 7 de julio). La revisión te pide ese salario, y sin él no da una cifra.',
  'faq.fixed_term': '¿Hay indemnización al acabar un contrato temporal?',
  'faq.fixed_term_answer':
    'Sí, 12 días por año, en proporción a los días trabajados (art. 49.1.c ET). Si empezó en 2011 o antes son 8 días; en 2012, 9; en 2013, 10; y en 2014, 11 (disposición transitoria 8.ª ET). Los contratos de sustitución y los formativos no tienen indemnización, ni los firmados antes del 4 de marzo de 2001 (disposición transitoria 8.ª.2 ET).',
  'faq.unknown_cause': '¿Y si no sé cómo terminó mi contrato?',
  'faq.unknown_cause_answer':
    'Marca «No lo sé». Se revisan las partidas que no dependen de la causa: el salario del mes de la baja, las vacaciones y las pagas extra. La indemnización depende de la causa y sin ella no se calcula. La causa está en la carta de despido y en el certificado de empresa, en la casilla «causa de la situación legal de desempleo».',
  'faq.deadlines': '¿Qué plazo tengo para pedir lo que falta en mi finiquito?',
  'faq.deadlines_answer':
    'Para cantidades como el salario pendiente, las vacaciones, las pagas extra o la indemnización por fin de contrato temporal, un año (art. 59.1 ET). En un despido (objetivo, colectivo, improcedente o disciplinario), el plazo para impugnarlo es de 20 días hábiles (art. 59.4 ET), y quien no esté de acuerdo con su indemnización suele plantearlo por esa misma vía. El plazo es corto, y un despacho laboralista, un despacho de graduado social o un sindicato pueden decirte cuál se aplica a tu caso.',
  'faq.null_dismissal': '¿Cuándo puede ser nulo un despido?',
  'faq.null_dismissal_answer':
    'Si te despiden estando embarazada, de permiso por nacimiento, adopción, guarda o acogimiento o en los 12 meses después de volver de él, teniendo o habiendo pedido un permiso, una reducción o una adaptación de jornada o una excedencia por cuidado, o siendo víctima de violencia de género o sexual, el despido podría ser nulo, salvo que el motivo no tenga nada que ver con esa situación (art. 55.5 ET). Estando de baja médica, podría serlo si el motivo es la enfermedad (Ley 15/2022, arts. 2.1 y 26), aunque los tribunales todavía no lo aplican de forma uniforme. La revisión te avisa si lo marcas, sin dar cifras para ese caso. Para impugnar el despido hay 20 días hábiles (art. 59.4 ET).',
  'faq.late_interest': '¿Y si todavía no me han pagado el finiquito?',
  'faq.late_interest_answer':
    'Lo que es salario lleva un interés por el retraso del 10 % al año desde la baja (art. 29.3 ET), aunque la cantidad se discuta (STS de 17 de junio de 2014, rcud 1315/2013). La revisión lo cuenta sobre el mínimo legal del salario del mes de la baja y de las pagas extra. La indemnización no lo lleva, y las vacaciones no disfrutadas no se suman porque es dudoso que lo lleven. Para reclamar las cantidades del finiquito hay un año desde la baja (art. 59.1 y 59.2 ET).',
  'faq.benefit': '¿Tengo paro si me despiden o se acaba mi contrato?',
  'faq.benefit_answer':
    'Cualquier despido es situación legal de desempleo, también el disciplinario aunque sea procedente, y el fin de un contrato temporal también lo es si no lo terminaste tú (arts. 267.1.a y 268.4 LGSS). Dejar el trabajo por decisión propia no lo es, salvo excepciones como un traslado o impagos graves de la empresa (art. 267 LGSS). Además hacen falta 360 días cotizados en los últimos 6 años, que pueden venir de varios trabajos, e inscribirte como demandante de empleo, entre otros requisitos (arts. 266 y 269.1 LGSS).',
  'faq.benefit_amount': '¿Cuánto paro voy a cobrar?',
  'faq.benefit_amount_answer':
    'Depende de lo cotizado por desempleo en los últimos 180 días. Se cobra el 70 % de esa base los primeros 180 días y el 60 % después (art. 270 LGSS), y en 2026 cada mes queda entre 560 € y 1.575 € brutos según tus hijos o hijas a cargo (SEPE). Dura de 120 a 720 días según lo cotizado en los últimos 6 años (art. 269.1 LGSS). La revisión del finiquito lo estima con tus datos, para jornada completa.',
  'faq.not_agreed': '¿Qué es firmar el finiquito como «no conforme»?',
  'faq.not_agreed_answer':
    'Es suscribirlo añadiendo «recibí no conforme» o «no conforme». Algunas personas lo hacen cuando no están de acuerdo con alguna cantidad. La ley prevé además que puedas pedir que esté presente alguien de la representación legal de la plantilla (art. 49.2 ET). Lo contamos solo como información, y qué hacer en cada caso puede valorarlo un despacho laboralista, un despacho de graduado social o un sindicato.',
  'faq.not_checkable': '¿Cuándo sale una partida como «no se puede comprobar»?',
  'faq.not_checkable_answer':
    'Cuando falta un dato sin el que no hay una cifra legal con la que comparar. Pasa con el preaviso de una dimisión, que fija tu convenio, y con los días de vacaciones que has disfrutado si marcas «No lo sé». Las vacaciones y las pagas extra sí se comparan. Como las empresas las calculan por días o por meses, se da el margen entre las dos cuentas, y tu convenio puede mejorar esas cifras.',
  'faq.data': '¿Se envían mis datos a algún sitio?',
  'faq.data_answer':
    'Lo que escribes, no. La revisión se calcula entera en tu navegador y no se guarda. Sí se mide qué pasos usas, sin cookies y sin identificarte: qué secciones abres, qué campo no se acepta o en qué tramo queda la diferencia. Nunca tus importes ni tus fechas. El detalle está en la página de privacidad.',

  'final_pay.lead_documents':
    'Calcula el mínimo legal de tu finiquito por despido, baja voluntaria o fin de contrato y compáralo con lo que te ofrece la empresa. Escribe los datos o sube una foto de tu finiquito.',

  'documents.start.question': '¿Cómo quieres empezar?',
  'documents.start.help':
    'Puedes subir los documentos que te ha dado la empresa para rellenar los datos con lo que se lea en ellos, o escribirlos tú. Antes de calcular nada, revisas cada dato.',
  'documents.start.choices': 'Cómo empezar',
  'documents.start.upload': 'Sube tus documentos',
  'documents.start.upload_hint':
    'Una IA lee los datos y tú los confirmas. Gratis, 2 lecturas al día.',
  'documents.start.manual': 'Rellenar a mano',
  'documents.start.manual_hint': 'Escribes los datos tú y nada sale de tu dispositivo.',
  'documents.start.unavailable':
    'La lectura automática de documentos no está disponible ahora mismo. Puedes escribir los datos a mano; el cálculo es el mismo.',
  'documents.upload.question': 'Sube tus documentos',
  'documents.upload.files': 'Sube lo que te hayan dado',
  'documents.upload.files_hint':
    'Por ejemplo, la carta de despido, el finiquito, tus nóminas, el certificado de empresa o tu vida laboral, en el orden que sea. Hasta 25 fotos o páginas de PDF en total. Las fotos y las páginas de los PDF se convierten en imágenes en tu dispositivo antes de enviarse.',
  'documents.upload.drop': 'Arrastra aquí tus fotos o PDF, o elígelos con el botón.',
  'documents.upload.camera': 'Hacer foto',
  'documents.upload.choose': 'Elegir fotos o PDF',
  'documents.upload.consent':
    'Doy mi consentimiento explícito para que una IA lea estos documentos y rellene el formulario. Sé que pueden incluir datos sensibles, como la afiliación a un sindicato o una baja médica. Se leen en la Unión Europea y no se guardan.',
  'documents.upload.consent_link': 'Cómo se tratan tus documentos',
  'documents.upload.send': 'Leer los documentos',
  'documents.upload.back': 'Volver',
  'documents.upload.selected': 'Archivos elegidos',
  'documents.upload.retake': 'Repetir',
  'documents.upload.send_anyway': 'Enviar igualmente',
  'documents.done.question': 'Datos leídos',
  'documents.done.continue': 'Revisar los datos',
  'documents.done.another': 'Subir más documentos',

  'documents.pass.title': 'Informe en PDF y carta «recibí no conforme»',
  'documents.pass.claim_title': 'Qué partidas son y cuánto falta en cada una',
  'documents.pass.text':
    'Con el pase de 4,99 € ves cada partida con su cifra, el cálculo paso a paso y la norma en que se apoya, y descargas el informe en PDF y la carta «recibí no conforme». Se generan en tu dispositivo.',
  'documents.pass.quiet_title': 'No hace falta que pagues',
  'documents.pass.quiet_text':
    'Con las cifras que has metido, nada queda por debajo del mínimo legal. Si aun así quieres tenerlo por escrito, el informe en PDF con cada partida y la carta «recibí no conforme» cuestan 4,99 €.',
  'documents.pass.quiet_report_text':
    'Con lo que has metido, nada sale por encima de lo que permite la norma. Si aun así quieres tenerlo por escrito, el informe en PDF cuesta 4,99 €.',
  'documents.pass.price':
    '4,99 € con IVA incluido. Un solo pago, sin cuenta ni suscripción. El pase dura 7 días y solo vale en este navegador: en ese tiempo puedes rehacer o corregir tu revisión, leer hasta 15 paquetes de documentos y volver a descargar el informe y la carta sin pagar otra vez. En otro dispositivo, en una ventana privada o si borras los datos de navegación, se pierde.',
  'documents.pass.waiver':
    'Quiero el informe ahora. Sé que, al ser contenido digital que se entrega al momento, pierdo el derecho de desistimiento (art. 103.m de la Ley General para la Defensa de los Consumidores y Usuarios).',
  'documents.pass.conditions': 'Condiciones de venta',
  'documents.pass.pay': 'Pagar 4,99 €',
  'documents.pass.paid_question': '¿Ya has pagado?',
  'documents.pass.paid_help':
    'Si pagaste desde este navegador y no ves la descarga, recupera aquí tu pase. Solo funciona en el navegador con el que pagaste.',
  'documents.pass.recover': 'Recuperar el pase',
  'documents.pass.download_report': 'Descargar el informe (PDF)',
  'documents.pass.download_letter': 'Descargar la carta (PDF)',
  'documents.letter.legend': 'Tus datos para la carta (opcional)',
  'documents.letter.hint': 'Lo que dejes en blanco queda como una línea para escribirlo a mano.',
  'documents.letter.name': 'Tu nombre y apellidos',
  'documents.letter.id': 'DNI o NIE',
  'documents.letter.company': 'Empresa',
  'documents.letter.place': 'Localidad',
  'documents.letter.date': 'Fecha',
  'documents.letter.reference': 'Número de contrato o de póliza',
  'documents.letter.privacy':
    'Estos datos solo se usan para rellenar la carta en tu dispositivo; no se envían ni se guardan.',
  'documents.notice.letter_details':
    'Más abajo puedes poner tu nombre y otros datos en la carta y descargarla otra vez.',
  'documents.pass.verify_retry': 'Comprobar otra vez',
  'documents.pass.letter_note':
    'La carta es una plantilla: si falta algo, lleva tus cifras. Usarla o no, y cómo, es decisión tuya.',

  'rental.documents.start_help':
    'Puedes subir tu contrato y los demás papeles del alquiler para rellenar los datos con lo que se lea en ellos, o escribirlos tú. Antes de calcular nada, revisas cada dato.',
  'rental.documents.upload':
    'Sube tu contrato y, si los tienes, avisos de subida, recibos, factura de la agencia y devolución de la fianza',
  'rental.documents.files_hint':
    'El contrato y, si los tienes, los avisos de subida, los recibos, la factura de la agencia o la devolución de la fianza, en el orden que sea. Hasta 25 fotos o páginas de PDF en total. Las fotos y las páginas de los PDF se convierten en imágenes en tu dispositivo antes de enviarse.',
  'rental.documents.consent':
    'Doy mi consentimiento explícito para que una IA lea estos documentos y rellene el formulario. Sé que pueden incluir datos personales, como nombres, DNI, direcciones o números de cuenta. Se leen en la Unión Europea y no se guardan.',
  'rental.pass.title': 'El detalle, el informe y las cartas',
  'rental.pass.text':
    'Por 4,99 € ves qué partidas son y el cálculo paso a paso de cada una (mes a mes y año a año, con el índice, el tope que aplica y las fuentes legales) y descargas el informe en PDF y, si tu revisión tiene cifras para ellas, las cartas sobre la fianza y las subidas. Se generan en tu dispositivo.',
  'rental.pass.claim_title': 'Qué partidas son y cuánto sale en cada una',
  'rental.pass.quiet_text':
    'Con los datos que has metido, nada sale por encima de lo que permite la ley. Si aun así quieres tenerlo por escrito, el informe en PDF con cada partida cuesta 4,99 €.',
  'rental.pass.price':
    '4,99 € con IVA incluido. Un solo pago, sin cuenta ni suscripción. El pase dura 7 días y solo vale en este navegador, también para la revisión del finiquito: en ese tiempo puedes rehacer o corregir tu revisión, leer hasta 15 paquetes de documentos y volver a ver el detalle y descargar el informe y las cartas sin pagar otra vez. En otro dispositivo, en una ventana privada o si borras los datos de navegación, se pierde.',
  'rental.pass.paid_help':
    'Si pagaste desde este navegador y no ves el detalle ni las descargas, recupera aquí tu pase. Solo funciona en el navegador con el que pagaste.',
  'rental.pass.waiver':
    'Quiero ver el detalle y el informe ahora. Sé que, al ser contenido digital que se entrega al momento, pierdo el derecho de desistimiento (art. 103.m de la Ley General para la Defensa de los Consumidores y Usuarios).',
  'rental.pass.download_deposit_letter': 'Descargar la carta de la fianza (PDF)',
  'rental.pass.download_rent_letter': 'Descargar la carta de la renta (PDF)',
  'rental.pass.letter_note':
    'Las cartas son plantillas con tus cifras. Se descargan en tu dispositivo y no se envían desde aquí: usarlas o no, y cómo, es decisión tuya.',
  'rental.letter.legend': 'Tus datos para las cartas (opcional)',
  'rental.letter.landlord': 'Nombre de tu casero o de la empresa',
  'rental.letter.address': 'Dirección de la vivienda',
  'rental.letter.iban': 'Cuenta (IBAN) para devolverte la fianza',
  'rental.letter.iban_hint': 'Solo va en la carta de la fianza.',
  'rental.letter.privacy':
    'Estos datos solo se usan para rellenar las cartas en tu dispositivo; no se envían ni se guardan.',
  'faq.pass': '¿Qué incluye el pase de 4,99 €?',
  'faq.pass_answer':
    'El pase vale para cualquier revisión durante 7 días, y solo en el navegador con el que pagas: en ese tiempo puedes rehacer o corregir tu revisión, leer hasta 15 paquetes de documentos y volver a descargar el informe y la carta sin pagar otra vez. No guardamos tu revisión en ningún sitio, así que conviene descargar el informe y la carta en cuanto pagas. El pase vive solo en ese navegador: en otro dispositivo, en una ventana privada o si borras los datos de navegación, se pierde, y «¿Ya has pagado?» solo lo recupera en el navegador con el que pagaste.',
  'faq.documents': '¿Qué pasa con mis documentos?',
  'faq.documents_answer':
    'Si subes tus documentos (la carta de despido, el finiquito, tus nóminas, el certificado de empresa o tu vida laboral), se envían cifrados a un servidor de Amazon Web Services en España, que se los pasa a un modelo de IA (Claude, de Anthropic, a través de Amazon Bedrock) dentro de la Unión Europea. El modelo indica qué es cada página, copia solo los datos que necesita el formulario y no calcula nada. Ni el servidor ni el modelo guardan el documento: se procesa en memoria y se descarta. Antes de subirlo te pedimos tu consentimiento, porque una nómina puede mostrar datos sensibles. Si prefieres no subir nada, puedes escribir los datos y nada sale de tu dispositivo.',

  'legal.updated': 'Actualizado el 14 de octubre de 2026',
  'legal.owner_name_label': 'Titular',
  'legal.owner_name': 'Endika Iglesias',
  'legal.owner_id_label': 'NIF',
  'legal.owner_id': '72406514F',
  'legal.owner_address_label': 'Domicilio',
  // Rendered only when not empty.
  'legal.owner_address': 'Calle Barranco del Novillo 26, 28051 Madrid',
  'legal.owner_contact_label': 'Contacto',
  'legal_notice.title': 'Aviso legal · eslojusto.es',
  'legal_notice.description':
    'Quién está detrás de eslojusto.es y qué hace y qué no hace su revisión del finiquito. Informa sobre la ley y no da asesoramiento jurídico.',
  'legal_notice.h1': 'Aviso legal',
  'legal_notice.who': 'Quién está detrás',
  'legal_notice.what_it_does': 'Qué hace la herramienta',
  'legal_notice.what_it_does_not': 'Qué no hace',
  'legal_notice.errors': 'Errores en las cifras',
  'legal_notice.conditions': 'Condiciones de venta del pase',
  'legal_notice.updated': 'Actualizado el 11 de octubre de 2026',
  'legal_notice.owner':
    'eslojusto.es es un proyecto personal. Estos son los datos de su titular (art. 10 de la Ley de Servicios de la Sociedad de la Información):',
  'legal_notice.seller': 'Lo vende {titular}, con NIF {nif}, titular de eslojusto.es.',
  'legal_notice.seller_address': 'Su domicilio es {domicilio}.',
  'not_found.title': 'Página no encontrada · eslojusto.es',
  'not_found.description':
    'Esta dirección no lleva a ninguna página de eslojusto.es. Desde aquí puedes ir a cualquiera de sus revisiones o a la portada.',
  'not_found.h1': 'No encontramos esta página',
  'not_found.lead':
    'Puede que el enlace esté mal escrito o que la página haya cambiado de dirección.',
  'not_found.home': 'Ir a la portada',
  'not_found.languages': 'La portada, en otros idiomas:',
  'privacy.title': 'Privacidad · eslojusto.es',
  'privacy.description':
    'Lo que escribes al revisar tu finiquito no sale de tu navegador. No hay cookies y los pasos se miden sin identificarte, con PostHog en la Unión Europea.',
  'privacy.h1': 'Privacidad',
  'privacy.summary': 'En resumen',
  'privacy.data': 'Qué se guarda y dónde',
  'privacy.data_review': 'Lo que escribes en la revisión',
  'privacy.data_theme': 'Tu elección de tema (claro u oscuro)',
  'privacy.data_analytics': 'Lo que se mide de tu visita',
  'privacy.data_server': 'Los registros del servidor',
  'privacy.data_documents': 'Los documentos que subes',
  'privacy.data_pass': 'Las lecturas gratis y el pase',
  'privacy.data_checkout': 'Tu revisión mientras pagas',
  'privacy.documents': 'Documentos y pagos',
  'privacy.analytics': 'Qué se mide',
  'privacy.who': 'Quién lo recibe',
  'privacy.cookies': 'Sin cookies',
  'privacy.legal_basis': 'Por qué se mide',
  'privacy.controller': 'Responsable, contacto y derechos',
  'privacy.rental.summary':
    'La revisión del alquiler funciona igual: lo que escribes se calcula en tu navegador y no se guarda.',
  'privacy.rental.data_review': 'Lo que escribes en la revisión del alquiler',
  'privacy.rental.data_review_where':
    'Solo en tu navegador, mientras la página está abierta. Las fechas de tu contrato, tus rentas y subidas, la fianza, los gastos y lo que te devolvieron se calculan en tu dispositivo y no se envían a ningún servidor ni se guardan. Al cerrar o recargar la página, desaparecen.',
  'privacy.rental.data_documents': 'Los documentos del alquiler que subes',
  'privacy.rental.data_documents_where':
    'Solo si eliges subirlos y das tu consentimiento: el contrato, los avisos de subida, los recibos, la factura de la agencia o la devolución de la fianza. Siguen el mismo camino que los demás documentos, por el mismo servidor en España y el mismo modelo en la Unión Europea, y tampoco se guardan. Un contrato de alquiler lleva datos personales tuyos y de otras personas: nombres y DNI de las partes y de quien avale, la dirección de la vivienda, cuentas bancarias o firmas. El modelo tiene orden de no copiar nombres de personas, DNI, NIE, cuentas, teléfonos, correos ni firmas, y el nombre del casero solo si es una empresa. Además, el servidor descarta cualquier texto copiado que aún lleve un DNI, una cuenta, un correo o un teléfono, y el nombre de un casero que no sea una empresa.',
  'privacy.rental.data_letters': 'Los datos de las cartas del alquiler',
  'privacy.rental.data_letters_where':
    'Lo que añades a las cartas (tu nombre, tu DNI o NIE, el nombre de tu casero, la dirección de la vivienda, la localidad y la cuenta IBAN en la que pides la fianza) solo rellena la carta en tu navegador. Las cartas y la cuenta no salen de tu dispositivo ni se guardan.',
  'privacy.rental.consent':
    'En el alquiler, el contrato y los demás papeles llevan datos personales tuyos y de terceros, como el casero, quien avale o la agencia: nombres, DNI, la dirección de la vivienda o cuentas bancarias. Por eso también te pedimos tu consentimiento explícito antes de subirlos, con la misma base jurídica. Quien sube los documentos no puede consentir por otras personas: sus datos se tratan por interés legítimo (art. 6.1.f del RGPD), solo mientras el modelo lee, y ni se copian ni se guardan. El modelo tiene orden de no copiar esos datos y el servidor descarta lo que aún los lleve; nada se guarda.',
  'privacy.rental.tracked_sheets': 'En la revisión del alquiler',
  'privacy.rental.tracked_sheets_what':
    'Lo mismo que en el finiquito con sus hojas (contrato, casero, entrada, renta, subidas, gastos, salida y resultado): que abres cada una, cuánto tardas en tramos y si vuelves atrás. Si un dato no se acepta, el nombre del campo y qué comprobación no pasó, por ejemplo «fecha del contrato», nunca lo que escribiste. Qué pregunta frecuente abres o de qué partida miras «Cómo se calcula», por su tipo (honorarios, fianza, garantía, pago por adelantado, subida, gasto, devolución o intereses de la fianza), nunca su concepto. Y si pulsas «Empezar de nuevo».',
  'privacy.rental.tracked_scope': 'Si tu contrato queda fuera de la revisión',
  'privacy.rental.tracked_scope_what':
    'El motivo, de una lista cerrada: firmado antes del 6 de marzo de 2019, de temporada, por habitaciones, para otro uso, de vivienda protegida o de renta antigua.',
  'privacy.rental.tracked_review': 'Al revisar el alquiler',
  'privacy.rental.tracked_review_what':
    'En qué tramo se firmó el contrato (de marzo de 2019 a mayo de 2023, de mayo de 2023 a octubre de 2026, o después), si el casero es una persona o una empresa, si es gran tenedor (sí, no o no lo sabes), qué tipo de cláusula de actualización tiene y cuántas subidas añadiste, en un tramo: 0, 1, 2 o 3 o más. De cada grupo de partidas (honorarios, garantías, subidas, gastos y devolución de la fianza), el resultado que más pesa, como «pagas de más» o «dentro del límite», o que no hay ninguna. Qué dudas cambian algún resultado, como una norma pendiente de convalidación o un «No lo sé». Si la diferencia es cero, menor de 100 €, de 100 a 500 €, de 500 a 2.000 € o mayor, si se ofrece el pase, si el resultado sale en resumen o con el detalle del pase, cuántas veces has revisado en esta página y cuánto tardaste, en tramos. Nunca un importe, una fecha, tu comunidad, tu código postal ni nada de lo que pone tu contrato.',
  'privacy.rental.tracked_documents': 'Al leer documentos del alquiler',
  'privacy.rental.tracked_documents_what':
    'Los mismos avisos que con los demás documentos, con los tipos del alquiler (contrato, aviso de subida, recibo, factura de la agencia o devolución de la fianza) y, si una página no es del alquiler, ese motivo. Al descargar, si es el informe, la carta de la fianza o la de la renta y, de una carta, si rellenaste ninguno, alguno o todos sus datos, nunca cuáles. Nunca nada de lo que ponen los documentos ni de lo que escribes en las cartas.',

  'privacy.employment.summary':
    'La revisión del contrato de trabajo funciona igual: lo que escribes se calcula en tu navegador y no se guarda.',
  'privacy.employment.data_review': 'Lo que escribes en la revisión del contrato',
  'privacy.employment.data_review_where':
    'Solo en tu navegador, mientras la página está abierta. Las fechas de tu contrato, tu salario, tu jornada, tus nóminas, tus contratos anteriores, la oferta de empleo y tus respuestas se calculan en tu dispositivo y no se envían a ningún servidor ni se guardan. La respuesta sobre si tienes una discapacidad reconocida, que solo se pregunta en un contrato de práctica profesional, tampoco sale de tu navegador. Al cerrar o recargar la página, desaparece todo.',
  'privacy.employment.data_documents': 'Los documentos del contrato que subes',
  'privacy.employment.data_documents_where':
    'Solo si eliges subirlos y das tu consentimiento: el contrato con sus anexos, tus nóminas, la oferta de empleo o tu vida laboral. Siguen el mismo camino que los demás documentos, por el mismo servidor en España y el mismo modelo en la Unión Europea, y tampoco se guardan. Un contrato puede llevar tu DNI, tu domicilio y a veces una discapacidad; una nómina, la cuota de un sindicato. El modelo tiene orden de no copiar nombres de personas, DNI, NIE, número de la Seguridad Social, domicilios, cuentas, teléfonos, correos ni firmas, ni nada sobre discapacidad, salud, bajas o afiliación sindical, y el nombre de la empresa solo si es una empresa. Además, el servidor descarta cualquier texto copiado que aún lleve un DNI, un NIE, un número de la Seguridad Social, una cuenta, un correo o un teléfono, o que hable de salud, bajas, discapacidad, sindicatos o embargos.',
  'privacy.employment.data_letters': 'Los datos de las cartas del contrato',
  'privacy.employment.data_letters_where':
    'Lo que añades a las cartas (tu nombre, tu DNI o NIE, la empresa, el centro de trabajo y la localidad) solo rellena la carta en tu navegador. Las cartas no salen de tu dispositivo ni se guardan.',
  'privacy.employment.consent':
    'En el contrato de trabajo, el contrato, las nóminas y la vida laboral pueden mostrar datos especialmente protegidos, como una discapacidad, una baja o la afiliación a un sindicato por su cuota. Por eso también te pedimos tu consentimiento explícito antes de subirlos, con la misma base jurídica. El modelo tiene orden de no copiar esos datos y el servidor descarta los textos que aún los lleven; nada se guarda.',
  'privacy.employment.tracked_sheets': 'En la revisión del contrato',
  'privacy.employment.tracked_sheets_what':
    'Lo mismo que en el finiquito con sus hojas (relación, tipo de contrato, contratos anteriores, salario, nóminas, jornada, periodo de prueba, vacaciones, cláusulas, información, oferta y resultado): que abres cada una, cuánto tardas en tramos y si vuelves atrás. Si un dato no se acepta, el nombre del campo y qué comprobación no pasó, por ejemplo «fecha de inicio», nunca lo que escribiste. Qué pregunta frecuente abres o de qué punto miras «Cómo se calcula», por su tipo (salario, tipo de contrato, encadenamiento, periodo de prueba, jornada, tiempo parcial, vacaciones y pagas, cláusulas, información, oferta o referencia), nunca su texto. Y si pulsas «Empezar de nuevo».',
  'privacy.employment.tracked_scope': 'Si tu contrato queda fuera de la revisión del contrato',
  'privacy.employment.tracked_scope_what':
    'El motivo, de una lista cerrada: una relación laboral especial, personal funcionario, un contrato por empresa de trabajo temporal, un contrato de relevo o tener menos de 18 años.',
  'privacy.employment.tracked_review': 'Al revisar el contrato',
  'privacy.employment.tracked_review_what':
    'En qué tramo empezó el contrato (antes de la reforma de marzo de 2022, en 2022 o 2023, en 2024 o 2025, o desde 2026), su tipo tal como lo eliges, si es a tiempo parcial, y si tienes contrato por escrito, eres técnico titulado o tu empresa tiene menos de 25 personas (sí, no o no lo sabes). De cada grupo de puntos (salario, tipo de contrato, encadenamiento, periodo de prueba, jornada, tiempo parcial, vacaciones, pagas extra, cláusulas e información), el resultado que más pesa, como «por debajo del mínimo» o «dentro del límite», que depende de un «No lo sé», o que no hay ninguno. En cuántos años queda el salario por debajo del SMI (0, 1, 2 o 3 o más) y si algún año aún no tiene SMI publicado. Cuántas nóminas añadiste, en un tramo (0, de 1 a 3, o 4 o más), y si añadiste tu vida laboral o una oferta, si el contrato nombra un convenio y, si se leyó su código, si es estatal, autonómico o provincial y de sector o de empresa, nunca cuál. Si la diferencia es cero, menor de 100 €, de 100 a 500 €, de 500 a 2.000 € o mayor, si se ofrece el pase, si el resultado sale en resumen o con el detalle del pase, cuántas veces has revisado en esta página y cuánto tardaste, en tramos. Nunca un importe, una fecha, el nombre de la empresa o del convenio, tu respuesta sobre discapacidad ni nada de lo que pone tu contrato.',
  'privacy.employment.tracked_documents': 'Al leer documentos del contrato',
  'privacy.employment.tracked_documents_what':
    'Los mismos avisos que con los demás documentos, con los tipos del contrato (contrato, nómina, vida laboral u oferta de empleo). Al descargar, si es el informe, la carta a la empresa, la carta para pedir la información por escrito o la petición del certificado de contratos temporales y, de una carta, si rellenaste ninguno, alguno o todos sus datos, nunca cuáles. Nunca nada de lo que ponen los documentos ni de lo que escribes en las cartas.',

  'legal_notice.employment': 'La revisión del contrato de trabajo',
  'legal_notice.employment.does':
    'Compara un contrato de trabajo de relación laboral común en España con lo que garantiza la ley: el salario frente al SMI de cada año, el tipo de contrato y su temporalidad, el encadenamiento de contratos con tu vida laboral, el periodo de prueba, la jornada y los descansos, el tiempo parcial, las vacaciones y las pagas extra, los límites que la ley pone a algunas cláusulas y la información que la empresa tiene que darte por escrito (Real Decreto 723/2026). Cada punto lleva la norma de la que sale, con su vigencia. Cuando la ley dice que un contrato temporal pasa a fijo, cita el artículo con su texto; no decide tu caso.',
  'legal_notice.employment.does_not':
    'No lee convenios colectivos ni sus tablas: lo que depende de tu convenio lo dice, y el salario de tu categoría solo lo compara si lo metes tú. No valora si la causa de un contrato temporal está justificada ni si una cláusula es válida más allá de lo que la ley fija por escrito, como su duración o su compensación. No calcula el salario neto, el IRPF ni las cotizaciones. No revisa relaciones laborales especiales, contratos por empresa de trabajo temporal, contratos de relevo ni a menores de 18 años, y en los contratos anteriores al 30 de marzo de 2022 no revisa la temporalidad.',
  'legal_notice.employment.beta':
    'Es una sección en pruebas: puede tener errores mientras se revisa con casos reales. Si ves un punto que no cuadra con la ley, puedes escribir a',
  'legal_notice.employment.pass':
    'En la revisión del contrato, el mismo pase muestra el detalle de cada punto y permite descargar un informe en PDF y la carta a la empresa, también generados en tu dispositivo. La carta para pedir la información por escrito y la petición del certificado de contratos temporales se descargan gratis. El pase vale para cualquier revisión durante sus {dias} días.',

  'legal_notice.rental': 'La revisión del alquiler',
  'legal_notice.rental.does':
    'Compara lo que pagas o has pagado por un alquiler de vivienda habitual, con contrato firmado desde el 6 de marzo de 2019, con lo que permite la ley: honorarios de la agencia, fianza y garantías, subidas anuales, gastos y devolución de la fianza con sus intereses. Cada partida lleva la norma de la que sale, con su vigencia y su estado.',
  'legal_notice.rental.pending':
    'Varias normas del alquiler cambiaron en 2026: el Congreso convalidó unas y derogó otras. Cada regla dice si está en vigor, pendiente de convalidación o derogada. Cuando un resultado depende de una norma pendiente, da las dos cuentas y el total solo suma la más baja; si depende de un decreto que el Congreso derogó, da las dos cuentas y no la suma.',
  'legal_notice.rental.does_not':
    'No valora desperfectos ni si un descuento de la fianza procede, no calcula el tope de la renta inicial en las zonas tensionadas, no aplica las normas propias de cada comunidad autónoma y no comprueba prórrogas ni preavisos más allá de sus fechas. Tampoco revisa contratos de temporada, por habitaciones, para otro uso ni firmados antes del 6 de marzo de 2019.',
  'legal_notice.rental.beta':
    'Es una sección en pruebas: puede tener errores mientras se revisa con casos reales. Si ves una cifra que no cuadra con la ley, puedes escribir a',
  'legal_notice.rental.pass':
    'En la revisión del alquiler, el mismo pase muestra el detalle de cada partida y permite descargar un informe en PDF y, si la revisión tiene cifras para ellas, cartas sobre la fianza y las subidas, también generados en tu dispositivo. El pase vale para cualquier revisión durante sus {dias} días, también la del finiquito.',

  'client.theme.to_dark': 'Tema: pasar a oscuro',
  'client.theme.to_light': 'Tema: pasar a claro',
  'client.month.1': 'enero',
  'client.month.2': 'febrero',
  'client.month.3': 'marzo',
  'client.month.4': 'abril',
  'client.month.5': 'mayo',
  'client.month.6': 'junio',
  'client.month.7': 'julio',
  'client.month.8': 'agosto',
  'client.month.9': 'septiembre',
  'client.month.10': 'octubre',
  'client.month.11': 'noviembre',
  'client.month.12': 'diciembre',
  'client.date.long': '{dia} de {mes} de {anio}',
  'client.date.month_year': '{mes} de {anio}',
  'client.date.day_month.1': 'enero',
  'client.date.day_month.2': 'febrero',
  'client.date.day_month.3': 'marzo',
  'client.date.day_month.4': 'abril',
  'client.date.day_month.5': 'mayo',
  'client.date.day_month.6': 'junio',
  'client.date.day_month.7': 'julio',
  'client.date.day_month.8': 'agosto',
  'client.date.day_month.9': 'septiembre',
  'client.date.day_month.10': 'octubre',
  'client.date.day_month.11': 'noviembre',
  'client.date.day_month.12': 'diciembre',
  'client.other_language.aria': 'Otro idioma',
  'client.other_language.text': 'Esta página también está en {idioma}.',
  'client.other_language.close': 'Cerrar el aviso de idioma',

  'client.summary.shortfall':
    'Con las cifras que has metido, a tu finiquito le podría faltar dinero:',
  'client.summary.all_match':
    'Tu finiquito coincide con el mínimo legal en todas las partidas que se pueden comprobar.',
  'client.summary.nothing_short':
    'Ninguna de las cifras que has metido está por debajo del mínimo legal.',
  'client.summary.no_figures':
    'Sin las cifras de tu finiquito no hay nada que comparar; puedes meterlas en la hoja «Tu finiquito».',
  'client.summary.short_one': 'Una partida podría quedarse corta: unos {importe}.',
  'client.summary.short_many': '{n} partidas podrían quedarse cortas: unos {importe} en total.',
  'client.summary.short_one_little': 'Una partida podría quedarse corta, en menos de 10 €.',
  'client.summary.short_many_little':
    '{n} partidas podrían quedarse cortas, en menos de 10 € en total.',
  'client.summary.benefit_yes':
    'Esta causa da derecho a paro: {cuantia} al mes en bruto los primeros 6 meses, si sumas al menos 360 días cotizados en los últimos 6 años.',
  'client.summary.benefit_yes_whole':
    'Esta causa da derecho a paro: {cuantia} al mes en bruto todo el tiempo que dure, si sumas al menos 360 días cotizados en los últimos 6 años.',
  'client.summary.benefit_yes_up_to_six':
    'Esta causa da derecho a paro: {cuantia} al mes en bruto, como mucho los primeros 6 meses, si sumas al menos 360 días cotizados en los últimos 6 años.',
  'client.summary.benefit_yes_no_figures':
    'Esta causa da derecho a paro si sumas al menos 360 días cotizados en los últimos 6 años; la cuantía depende de tus últimas nóminas.',
  'client.summary.benefit_no': 'Esta causa no da derecho a paro.',
  'client.summary.benefit_no_resignation':
    'Una baja voluntaria no da derecho a paro, salvo excepciones como un traslado, una modificación sustancial de tus condiciones que te perjudique, un incumplimiento grave de la empresa o la violencia de género o sexual (art. 267.1.a.5.º LGSS).',
  'client.summary.benefit_unknown':
    'El paro depende de la causa: un despido o el fin de un contrato temporal dan derecho si sumas al menos 360 días cotizados en los últimos 6 años; una baja voluntaria, no.',
  'client.summary.dismissal_deadline':
    'El plazo para impugnar un despido es de 20 días hábiles (art. 59.4 ET).',
  'client.summary.dismissal_deadline_if':
    'Si fue un despido, el plazo para impugnarlo es de 20 días hábiles (art. 59.4 ET).',
  'client.summary.benefit_deadline':
    'Para cobrar el paro tienes que inscribirte como demandante de empleo y pedirlo en los 15 días siguientes al fin del contrato (hábiles, según el SEPE). Si tu finiquito paga vacaciones no disfrutadas, el plazo cuenta desde que terminan esos días (arts. 266 y 268 LGSS).',

  'client.status.below_minimum': 'Por debajo del mínimo legal: faltan {importe}',
  'client.status.matches': 'Coincide con el mínimo legal',
  'client.status.above_minimum': 'Por encima del mínimo legal',
  'client.status.deduction_too_high': 'El descuento supera el máximo: {importe}',
  'client.status.deduction_within_max': 'Descuento dentro del máximo',
  'client.status.not_checkable': 'No se puede comprobar sin tu convenio',
  'client.status.no_employer_figure': 'No has metido la cifra de tu finiquito',
  'client.status.no_severance': 'No te corresponde indemnización por ley en este caso',
  'client.status.no_severance_disciplinary':
    'Si el despido es procedente, no hay indemnización (art. 55.7 ET). Si se declarara improcedente, la referencia sería {importe}; el plazo para impugnar un despido es de 20 días hábiles (art. 59.4 ET).',
  'client.status.not_checkable_days': 'No se puede comprobar sin los días que has disfrutado',
  'client.status.not_checkable_cause': 'Sin la causa no se calcula la indemnización',
  'client.status.not_checkable_erte': 'No se puede comprobar sin tu salario de antes del ERTE',
  'client.range.minimum': 'Mínimo legal',
  'client.range.maximum_deduction': 'Máximo que pueden descontarte',
  'client.range.agreement': 'Depende de tu convenio',
  'client.range.days': 'Depende de los días que has disfrutado',
  'client.range.cause': 'Depende de la causa',
  'client.range.erte': 'Depende de tu salario de antes del ERTE',
  'client.range.between': 'entre {minimo} y {maximo}',
  'client.no_figure': 'Sin cifra',
  'client.agreement_may_improve': 'Tu convenio puede mejorar esta cifra (más días, otro devengo).',
  'client.or_more.ere_agreement':
    'O más, según el acuerdo del ERE: el acuerdo del periodo de consultas puede mejorar este mínimo (art. 51.2 ET). Esta revisión no lo conoce.',
  'client.source.in_force': 'en vigor desde {fecha}',
  'client.source.effective_from': 'con efectos desde {fecha}',
  'client.unfair_reference':
    'Si un juzgado declarase improcedente el despido, la indemnización sería de {importe}.',
  'client.unfair_reference_objective':
    'Referencia: si un juzgado declarase improcedente el despido, la indemnización sería de {importe} (33 días de salario por año trabajado, 45 por el tiempo anterior al 12 de febrero de 2012, con sus topes).',

  'client.other_contracts.contract': 'Otro trabajo {n}',
  'client.other_contracts.start': 'Fecha de alta del trabajo {n}',
  'client.other_contracts.end': 'Fecha de baja del trabajo {n}',
  'client.other_contracts.remove': 'Quitar el otro trabajo {n}',

  'client.unemployment.status.yes':
    'Esta causa da derecho a paro si cumples el resto de requisitos',
  'client.unemployment.status.no': 'No da derecho a paro',
  'client.unemployment.status.unknown': 'Depende de la causa',
  'client.unemployment.reason.resignation':
    'Dejar el trabajo por decisión propia no es situación legal de desempleo (art. 267.2.a LGSS).',
  'client.unemployment.reason.fixed_term_end':
    'El fin de un contrato temporal es situación legal de desempleo, salvo que lo terminaras tú (art. 267.1.a.6.º LGSS).',
  'client.unemployment.reason.objective_dismissal':
    'El despido objetivo es situación legal de desempleo (art. 267.1.a.4.º LGSS).',
  'client.unemployment.reason.collective_dismissal':
    'El despido colectivo es situación legal de desempleo (art. 267.1.a.1.º LGSS).',
  'client.unemployment.reason.unfair_dismissal':
    'El despido es situación legal de desempleo (art. 267.1.a.3.º LGSS).',
  'client.unemployment.reason.disciplinary_dismissal':
    'El despido disciplinario también es situación legal de desempleo, aunque no se impugne (arts. 267.1.a.3.º y 268.4 LGSS).',
  'client.unemployment.reason.unknown':
    'Depende de la causa: un despido o el fin de un contrato temporal son situación legal de desempleo; una baja voluntaria, no (art. 267 LGSS).',
  'client.unemployment.about': 'unos {importe}',
  'client.unemployment.amount.two':
    'Serían {tramo1} al mes los primeros 6 meses y {tramo2} después, en bruto.',
  'client.unemployment.amount.one': 'Serían {tramo1} al mes, en bruto.',
  'client.unemployment.amount.children_unknown':
    'Es un margen porque no has dicho cuántos hijos o hijas tienes a tu cargo: el mínimo y el máximo cambian según cuántos tengas.',
  'client.unemployment.deduction':
    'De ahí se descuentan unos {ss} al mes de Seguridad Social y el IRPF que te corresponda, que esta revisión no calcula.',
  'client.unemployment.no_figures':
    'Depende de tus últimas nóminas. La cantidad sale de lo cotizado en los últimos 180 días (art. 270.1 LGSS) y este contrato dura menos, así que entra otro trabajo que esta revisión no conoce.',
  'client.unemployment.no_figures_base':
    'Con este salario no podemos estimar la cuantía (puede ser jornada parcial); depende de tus bases de cotización.',
  'client.unemployment.duration.maximum': 'Unos {dias} días ({meses} meses), el máximo.',
  'client.unemployment.duration.at_least':
    'Al menos unos {dias} días ({meses} meses) solo por este trabajo. Si cotizaste en otros trabajos en los últimos 6 años y no los usaste para otro paro, puede ser más; lo ves en tu vida laboral.',
  'client.unemployment.duration.exact':
    'Unos {dias} días ({meses} meses), con las fechas que has puesto.',
  'client.unemployment.duration.up_to_floor':
    'Hasta unos {dias} días ({meses} meses). Si cobraste paro después de alguno de estos contratos, esos días ya se usaron y puede ser menos, pero no menos de unos {minimo} días ({meses_minimo} meses): los de este último contrato, que van después de ese paro (art. 269.2 LGSS).',
  'client.unemployment.duration.up_to':
    'Hasta unos {dias} días ({meses} meses); si cobraste paro después de alguno de estos contratos, esos días ya se usaron y puede ser menos (art. 269.2 LGSS).',
  'client.unemployment.duration.depends':
    'Depende de lo que hayas cotizado en otros trabajos: con lo que sabe esta revisión no se llega a 360 días. Lo ves en tu vida laboral.',
  'client.unemployment.duration.holiday_note':
    'Las vacaciones pagadas y no disfrutadas también cuentan como cotizadas (art. 269.4 LGSS) y aquí no se suman, así que puede salir algo más.',
  'client.unemployment.qualifying.this_contract':
    'Solo con este contrato ya tienes los 360 días cotizados que hacen falta en los últimos 6 años (art. 269.1 LGSS).',
  'client.unemployment.qualifying.other_contracts':
    'Con este contrato y los que has añadido sumas {dias} días cotizados; hacen falta 360 en los últimos 6 años (art. 269.1 LGSS).',
  'client.unemployment.qualifying.depends':
    'Con este contrato llevas {dias} días cotizados; hacen falta 360 en los últimos 6 años (art. 269.1 LGSS). Si trabajaste antes, lo ves en tu vida laboral.',
  'client.unemployment.qualifying.depends_other_contracts':
    'Con estos contratos sumas {dias} días cotizados; hacen falta 360 en los últimos 6 años que no hayas usado ya para otro paro (art. 269 LGSS). Lo ves en tu vida laboral.',

  'client.reveal.checked': 'Comprobado con la ley: {partida}',
  'client.reveal.summary': 'Partidas comprobadas: {partidas}. Referencias legales: {referencias}.',
  'client.item.pending_salary': 'Salario del mes de la baja',
  'client.item.holiday_pay': 'Vacaciones devengadas y no disfrutadas',
  'client.item.extra_pay': 'Pagas extra devengadas',
  'client.item.severance': 'Indemnización',
  'client.item.employer_notice': 'Preaviso no dado por la empresa',
  'client.item.notice_deduction': 'Descuento por preaviso no cumplido',

  'client.calculation.pending_salary':
    '{salario} × {dias} días trabajados del mes, entre 30 días (mes comercial) y {dias_mes} días (mes natural): de {desde} a {hasta}.',
  'client.calculation.holiday_pay.accrual':
    '{anuales} días {unidad} al año: por días, × {dias}/{dias_ejercicio} días trabajados en {ejercicio} = {por_dias} días devengados; por meses, × {meses}/12 = {por_meses} días devengados',
  'client.calculation.holiday_pay.accrual_from_start':
    '{anuales} días {unidad} al año: por días, × {dias}/{dias_ejercicio} días trabajados en {ejercicio} = {por_dias} días devengados; por meses, × {meses}/12 = {por_meses} días devengados; por meses desde el alta, × {meses_alta}/12 = {por_meses_alta} días devengados',
  'client.calculation.holiday_pay.days_unknown':
    '{devengo}. Sin saber cuántos días has disfrutado este año no se puede comprobar.',
  'client.calculation.holiday_pay.over_taken':
    '{devengo}, menos {disfrutados} disfrutados: has disfrutado más días de los devengados. Que proceda o no un descuento por los días disfrutados de más depende del convenio.',
  'client.calculation.holiday_pay.pending':
    '{devengo}, menos {disfrutados} disfrutados = entre {minimo} y {maximo} días naturales pendientes × {diario_mensual} (salario mensual / 30) o {diario_anual} (salario anual / 365) al día.',
  'client.calculation.holiday_pay.pending_working':
    '{devengo}, menos {disfrutados} disfrutados = entre {minimo} y {maximo} días laborables pendientes. La calculadora toma {minimo_laborables} días laborables como los 30 naturales de la ley (una equivalencia, no un texto de la ley), así que son entre {minimo_naturales} y {maximo_naturales} días naturales × {diario_mensual} (salario mensual / 30) o {diario_anual} (salario anual / 365) al día.',
  'client.calculation.holiday_pay.counted':
    'Hemos contado {disfrutados} días {unidad} disfrutados de {anuales} al año.',
  'client.calculation.holiday_pay.unit.working': 'laborables ({dias_semana} por semana)',
  'client.calculation.holiday_pay.unit.calendar': 'naturales',
  'client.calculation.methods.two_counts':
    'Las empresas lo calculan por días naturales o por meses (meses enteros más los días del mes en curso / 30); se muestran las dos cuentas.',
  'client.calculation.methods.three_counts':
    'Las empresas lo calculan por días naturales o por meses (meses enteros más los días sueltos / 30), contando los meses por calendario o desde tu fecha de alta; se muestran las tres cuentas.',
  'client.calculation.extra_pay.share':
    '{importe} × {dias}/{total} días = {por_dias} o × {meses}/{meses_periodo} meses = {por_meses}',
  'client.calculation.extra_pay.share_from_start':
    '{importe} × {dias}/{total} días = {por_dias} o × {meses}/{meses_periodo} meses = {por_meses} o × {meses_alta}/{meses_periodo} meses desde el alta = {por_meses_alta}',
  'client.calculation.extra_pay.annual':
    'Devengo anual: {verano} + {navidad}, suponiendo que no se ha cobrado nada del periodo abierto.',
  'client.calculation.extra_pay.semiannual':
    'Devengo semestral: {paga}, suponiendo que no se ha cobrado nada del periodo abierto.',
  'client.calculation.extra_pay.unknown':
    'Sin saber cómo se devengan las pagas, entre el devengo semestral y el anual ({verano} + {navidad}; o bien {paga}).',
  'client.calculation.extra_pay.same_count_for_both':
    'Cada cuenta se aplica igual a las dos pagas.',
  'client.calculation.extra_pay.summer_in_last_payslip':
    'La paga de verano se suele cobrar en junio o julio: puede ir ya en la nómina de ese mes, así que el mínimo de esa paga parte de 0 €.',
  'client.calculation.extra_pay.christmas_in_last_payslip':
    'La paga de Navidad se suele cobrar en diciembre: puede ir ya en la nómina de ese mes, así que el mínimo de esa paga parte de 0 €.',
  'client.calculation.extra_pay.single':
    'Con una sola paga extra no se sabe cuál es (verano o Navidad), por lo que se muestra el rango entre ambas.',
  'client.calculation.extra_pay.over_two':
    'Solo se calculan las dos pagas habituales (verano y Navidad); las demás dependen del convenio.',
  'client.calculation.employer_notice':
    '{preaviso} días de preaviso − {recibidos} recibidos = {faltan} días × entre {minimo} y {maximo} al día.',
  'client.calculation.employer_notice_fixed_term_criterion':
    'El art. 49.1.c obliga a avisar con 15 días cuando el contrato temporal duró más de un año, pero no dice qué pasa si no se avisa. La revisión cuenta los días que faltan como en el despido objetivo (art. 53.1.c): es un criterio, no una cifra que fije la ley.',
  'client.calculation.notice_deduction':
    '{convenio} días de preaviso del convenio − {dados} dados = {faltan} días × {diario} al día como máximo.',
  'client.calculation.notice_deduction.agreement_unknown':
    'El plazo de preaviso de una dimisión lo fija el convenio; sin ese dato no se puede comprobar el descuento.',
  'client.calculation.severance.unfair': '{meses} meses × 2,75 = {dias} días.',
  'client.calculation.severance.objective': '{meses} meses × 20/12 = {dias} días.',
  'client.calculation.severance.collective':
    'En un despido colectivo, cada despido sigue el art. 53.1 ET (art. 51.4 ET): 20 días por año, prorrateando por meses, con un tope de 12 mensualidades.',
  'client.calculation.severance.cause_unknown':
    'La indemnización depende de la causa y sin ella no se calcula. Lo que no depende de la causa (el salario del mes, las vacaciones y las pagas extra) sí se revisa. La causa está en la carta de despido y en el certificado de empresa, en la casilla «causa de la situación legal de desempleo».',
  'client.calculation.severance.erte_reduced':
    'Con un ERTE de reducción de jornada, la indemnización se calcula con el salario de antes de la reducción (STS 678/2018, de 27 de junio): {salario} al mes.',
  'client.calculation.severance.erte_suspended':
    'Con un ERTE de suspensión, los meses suspendidos no cuentan: la indemnización se calcula con lo cobrado en los meses trabajados (STS 638/2022, de 7 de julio): {salario} al mes.',
  'client.calculation.severance.erte_salary_unknown':
    'Con un ERTE, la indemnización debería calcularse con el salario completo de antes del ERTE, no con el de tus últimas nóminas (STS 678/2018 y STS 638/2022). Sin ese salario no se da una cifra.',
  'client.calculation.severance.first_stretch':
    'Tramo hasta 11-02-2012: {meses} meses × 3,75 = {dias} días.',
  'client.calculation.severance.second_stretch':
    'Tramo desde 12-02-2012: {meses} meses × 2,75 = {dias} días.',
  'client.calculation.severance.over_cap':
    'Supera {tope} días: el tramo posterior no suma y el máximo es {maximo} días.',
  'client.calculation.severance.cap': 'Tope de {tope} días.',
  'client.calculation.severance.total': 'Total {dias} días × {diario}/día.',
  'client.calculation.severance.cgpj_range':
    'La calculadora del CGPJ y su guía cuentan distinto los meses en este caso (un mes de diferencia); por eso damos un margen entre ambas cifras.',
  'client.calculation.severance.fixed_term': '{dias} días × {dias_anuales}/365 × {diario}/día',
  'client.calculation.severance.fixed_term_before_2001':
    'Los contratos temporales firmados antes del 4 de marzo de 2001 no tienen esta indemnización: se rigen por la norma de entonces (DT 8.ª ET), salvo que el convenio la prevea.',
  'client.calculation.severance.replacement':
    'Los contratos de sustitución no generan indemnización por fin de contrato.',
  'client.calculation.severance.training':
    'Los contratos de formación no generan indemnización por fin de contrato.',
  'client.calculation.severance.resignation': 'La dimisión voluntaria no genera indemnización.',
  'client.calculation.severance.disciplinary':
    'El despido disciplinario declarado procedente no genera indemnización. Si se declara improcedente, se calcula como un despido improcedente.',

  'client.calculation.late_interest':
    '10 % al año × {base} × {dias} días desde la baja / 365 = {importe}. El Tribunal Supremo lo aplica a las deudas de salario aunque la cantidad se discuta (STS de 17 de junio de 2014, rcud 1315/2013).',
  'client.calculation.late_interest.scope':
    'Solo cuenta lo que es salario: el salario del mes de la baja y las pagas extra, por su mínimo legal. La indemnización no lleva este interés, y las vacaciones no disfrutadas no se suman porque es dudoso que lo lleven.',

  'client.warning.cause_unknown.title': 'Sin la causa',
  'client.warning.cause_unknown':
    'Sin la causa solo se revisan las partidas que no dependen de ella: el salario del mes de la baja, las vacaciones y las pagas extra. La indemnización no se calcula. La causa está en la carta de despido y en el certificado de empresa, en la casilla «causa de la situación legal de desempleo».',
  'client.warning.null_dismissal.title': 'Este despido podría ser nulo',
  'client.warning.null_dismissal.protected':
    'Por lo que has marcado, el despido podría ser nulo (art. 55.5 ET), salvo que el motivo no tenga nada que ver con esa situación.',
  'client.warning.null_dismissal.sick_leave':
    'Despedir a alguien de baja médica podría ser nulo si el motivo es la enfermedad: la Ley 15/2022 prohíbe discriminar por enfermedad o condición de salud y hace nulos esos actos (arts. 2.1 y 26). Los tribunales todavía no lo aplican de forma uniforme.',
  'client.warning.null_dismissal.effects':
    'Si un juzgado lo declarase nulo, la empresa tendría que readmitirte y pagarte los salarios que dejaste de cobrar (arts. 55.6 y 53.5 ET). Esta revisión no calcula cifras para ese caso.',
  'client.warning.null_dismissal.deadline':
    'Para impugnar el despido hay 20 días hábiles desde la fecha de baja (art. 59.4 ET); presentar la papeleta de conciliación interrumpe el plazo. Un despacho laboralista, una asesoría laboral o un sindicato pueden decirte cómo se aplica a tu caso.',
  'client.warning.erte_unknown.title': 'Si estabas en un ERTE',
  'client.warning.erte_unknown':
    'Con un ERTE, la indemnización debería calcularse con el salario completo de antes del ERTE: con jornada reducida, el de antes de la reducción (STS 678/2018); con el contrato suspendido, lo cobrado en los meses trabajados (STS 638/2022). Si alguna de tus últimas nóminas es de un ERTE, la indemnización de esta revisión puede quedarse corta.',
  'client.warning.late_interest.title': 'Si aún no te han pagado',
  'client.warning.late_interest.amount':
    'Lo que es salario lleva un interés por el retraso del 10 % al año (art. 29.3 ET): unos {importe} desde la baja hasta hoy. La indemnización no lo lleva, y las vacaciones no disfrutadas no se suman porque es dudoso que lo lleven.',
  'client.warning.late_interest.none':
    'Lo que es salario lleva un interés por el retraso del 10 % al año (art. 29.3 ET), contado desde la baja; hoy todavía no suma nada. La indemnización no lo lleva, y las vacaciones no disfrutadas no se suman porque es dudoso que lo lleven.',
  'client.warning.late_interest.days_left':
    'Para reclamar las cantidades del finiquito hay un año desde la baja (art. 59.1 y 59.2 ET): te quedan {dias} días para reclamarlo.',
  'client.warning.late_interest.one_day_left':
    'Para reclamar las cantidades del finiquito hay un año desde la baja (art. 59.1 y 59.2 ET): te queda 1 día para reclamarlo.',
  'client.warning.late_interest.last_day':
    'Para reclamar las cantidades del finiquito hay un año desde la baja (art. 59.1 y 59.2 ET): hoy es el último día.',
  'client.warning.late_interest.lapsed':
    'Ha pasado más de un año desde la baja, así que puede haber prescrito (art. 59.1 y 59.2 ET), salvo que algo interrumpiera el plazo. Por eso no se cuenta el interés.',
  'client.warning.late_interest.other_deadline':
    'Es un plazo distinto de los 20 días hábiles para impugnar un despido (art. 59.4 ET).',

  'client.unchecked.net_pay': 'El neto: retenciones de IRPF y cotizaciones',
  'client.unchecked.bonuses':
    'Pluses, complementos, horas extra y comisiones de tu convenio o contrato',
  'client.unchecked.additional_extra_pay': 'Pagas extra además de las dos ordinarias',
  'client.unchecked.dismissal_cause':
    'Si la causa de despido está justificada, algo que decide un juzgado',
  'client.unchecked.processing_wages': 'Salarios de tramitación',

  'client.error.missing_cause': 'Elige cómo terminó tu contrato',
  'client.error.missing_fixedTermType': 'Elige el tipo de contrato temporal',
  'client.error.missing_startDate': 'Escribe la fecha de alta',
  'client.error.missing_endDate': 'Escribe la fecha de baja',
  'client.error.missing_monthlySalary': 'Escribe tu salario bruto mensual',
  'client.error.missing_extraPayProrated': 'Elige sí o no',
  'client.error.missing_extraPayCount': 'Escribe cuántas pagas extra tienes',
  'client.error.missing_extraPayAmount': 'Falta el importe',
  'client.error.missing_annualHolidayDays': 'Escribe cuántos días de vacaciones tienes al año',
  'client.error.missing_holidayDaysTaken':
    'Escribe cuántos días has disfrutado este año (0 si ninguno) o marca «No lo sé»',
  'client.error.missing_value': 'Falta este dato',
  'client.error.invalid_date': 'La fecha no es válida',
  'client.error.invalid_amount': 'No se entiende la cifra: escríbela como 1.234,56',
  'client.error.invalid_start_date': 'La fecha de alta no es válida',
  'client.error.invalid_end_date': 'La fecha de baja no es válida',
  'client.error.end_before_start': 'La fecha de baja es anterior a la de alta',
  'client.error.end_too_far_ahead': 'La fecha de baja no puede estar a más de un año en el futuro',
  'client.error.salary_out_of_range':
    'El salario mensual debe ser mayor que 0 y no pasar de 1.000.000 €',
  'client.error.extra_pay_count_out_of_range': 'El número de pagas debe estar entre 0 y 6',
  'client.error.extra_pay_amount_out_of_range':
    'El importe de la paga extra debe ser mayor que 0 y no pasar de 1.000.000 €',
  'client.error.annual_holidays_out_of_range':
    'Los días naturales de vacaciones al año deben estar entre 0 y 60',
  'client.error.holidays_taken_out_of_range':
    'Los días naturales disfrutados deben estar entre 0 y 60',
  'client.error.annual_working_holidays_out_of_range':
    'Los días laborables de vacaciones al año no pueden pasar del doble del mínimo de la ley',
  'client.error.working_holidays_taken_out_of_range':
    'Los días laborables disfrutados no pueden pasar del doble del mínimo de la ley',
  'client.error.work_week_out_of_range': 'Escribe cuántos días trabajas a la semana, de 1 a 7',
  'client.error.notice_out_of_range': 'Los días de preaviso deben estar entre 0 y 90',
  'client.error.missing_fixed_term_type': 'Indica el tipo de contrato temporal',
  'client.error.missing_children': 'Elige una opción; «Prefiero no decirlo» también vale',
  'client.error.missing_benefitDrawnSince': 'Elige sí, no o «No lo sé»',
  'client.error.other_contract_invalid_start_date':
    'La fecha de alta de este contrato no es válida',
  'client.error.other_contract_invalid_end_date': 'La fecha de baja de este contrato no es válida',
  'client.error.other_contract_end_before_start':
    'La fecha de baja de este contrato es anterior a la de alta',
  'client.error.other_contract_ends_after_this_one':
    'La fecha de baja de este contrato es posterior a la del contrato que estás revisando',
  'client.documents.mark': 'Leído del documento · confianza {nivel}',
  'client.documents.mark_derived': 'Sale del total de tu nómina · confianza {nivel}',
  'client.documents.mark_low': ': compruébalo',
  'client.documents.mark_conflict':
    'Leído del documento · otro documento dice otra cosa: compáralos',
  'client.documents.confidence.high': 'alta',
  'client.documents.confidence.medium': 'media',
  'client.documents.confidence.low': 'baja',
  'client.documents.status.preparing': 'Preparando los archivos…',
  'client.documents.status.preparing_n': 'Preparando {k} de {total}…',
  'client.documents.status.captcha': 'Comprobando que no eres un robot…',
  'client.documents.status.locating': 'Buscando las páginas útiles de {nombre}…',
  'client.documents.status.locating_n':
    'Preparando la página {k} de {total} para buscar las útiles…',
  'client.documents.status.reading':
    'Leyendo los documentos. Puede tardar hasta dos minutos si son muchas páginas.',
  'client.documents.photo': 'Foto {n}',
  'client.documents.pdf_page': '{nombre}, página {n}',
  'client.documents.pdf_page_detail': 'Página {n} de {total}',
  'client.documents.pdf_long_detail': '{total} páginas: al leer se buscan las útiles',
  'client.documents.pdf_long':
    'Añadido: {nombre}. Tiene {total} páginas, más de las que caben: al leer se buscarán sus páginas útiles.',
  'client.documents.located': 'De {nombre} se leen las páginas {paginas}.',
  'client.documents.locate_failed':
    'No se han podido buscar las páginas útiles de {nombre}: se leen sus páginas 1 a {k}.',
  'client.documents.pdf_added': 'Añadido: {nombre}. Páginas: {total}.',
  'client.documents.pdf_pages_fit':
    'De {nombre} caben las páginas 1 a {k} de {total}: como mucho 25 fotos o páginas en total.',
  'client.documents.count': 'Llevas {n} de 25.',
  'client.documents.status.opening': 'Abriendo el PDF…',
  'client.documents.remove': 'Quitar',
  'client.documents.remove_label': 'Quitar {nombre}',
  'client.documents.added_one': 'Añadido: {nombre}. Llevas {n} de 25.',
  'client.documents.added_many': 'Añadidos {k} archivos. Llevas {n} de 25.',
  'client.documents.already_added': 'Ya estaba añadido: {nombre}.',
  'client.documents.removed': 'Quitado: {nombre}. Llevas {n} de 25.',
  'client.documents.left_out_one': '1 archivo no se ha añadido.',
  'client.documents.left_out_many': '{k} archivos no se han añadido.',
  'client.documents.kind.settlement_proposal': 'Propuesta de finiquito',
  'client.documents.kind.payslip': 'Nómina',
  'client.documents.kind.payslip_month': 'Nómina de {mes}',
  'client.documents.kind.dismissal_letter': 'Carta de despido',
  'client.documents.kind.company_certificate': 'Certificado de empresa',
  'client.documents.kind.settlement_agreement': 'Acuerdo o acta de conciliación',
  'client.documents.kind.work_history': 'Vida laboral',
  'client.documents.kind.pages': '{nombre} ({n} páginas)',
  'client.documents.kind.other_one': '1 página sin datos útiles',
  'client.documents.kind.other_many': '{n} páginas sin datos útiles',
  'client.documents.source.settlement_proposal': 'la propuesta de finiquito',
  'client.documents.source.payslip': 'la nómina',
  'client.documents.source.dismissal_letter': 'la carta de despido',
  'client.documents.source.company_certificate': 'el certificado de empresa',
  'client.documents.source.settlement_agreement': 'el acuerdo o acta de conciliación',
  'client.documents.source.work_history': 'la vida laboral',
  'client.documents.field.startDate': 'Fecha de alta',
  'client.documents.field.endDate': 'Fecha de baja',
  'client.documents.field.cause': 'Cómo terminó el contrato',
  'client.documents.field.fixedTermType': 'Tipo de contrato temporal',
  'client.documents.field.pending_salary': 'Salario pendiente',
  'client.documents.field.holiday_pay': 'Vacaciones no disfrutadas',
  'client.documents.field.extra_pay': 'Pagas extra',
  'client.documents.field.severance': 'Indemnización',
  'client.documents.field.employer_notice': 'Falta de preaviso',
  'client.documents.field.notice_deduction': 'Descuento por preaviso',
  'client.documents.field.annualHolidayDays': 'Días de vacaciones al año',
  'client.documents.field.holidayDaysTaken': 'Días de vacaciones disfrutados',
  'client.documents.field.deposit': 'Fianza',
  'client.documents.field.agreedOn': 'Fecha del contrato',
  'client.documents.field.principal': 'Importe del préstamo',
  'client.documents.field.nominalRate': 'Tipo de interés nominal (TIN)',
  'client.documents.field.declaredApr': 'TAE',
  'client.documents.field.declaredTotalPayable': 'Importe total adeudado',
  'client.documents.field.instalmentCount': 'Número de cuotas',
  'client.documents.field.instalmentAmount': 'Importe de cada cuota',
  'client.documents.field.agreedEndOn': 'Día en que acababa el préstamo',
  'client.documents.field.expiresOn': 'Fecha de vencimiento de la póliza',
  'client.documents.field.initialRate': 'Tipo de interés inicial',
  'client.documents.kind.credit_agreement': 'Contrato del crédito',
  'client.documents.kind.credit_precontract_info': 'Información previa (INE)',
  'client.documents.kind.amortization_schedule': 'Cuadro de amortización',
  'client.documents.kind.early_repayment_statement': 'Liquidación de la amortización anticipada',
  'client.documents.kind.revolving_agreement': 'Contrato de la tarjeta',
  'client.documents.kind.card_statement': 'Extracto de la tarjeta',
  'client.documents.kind.card_statement_month': 'Extracto de {mes}',
  'client.documents.kind.insurance_policy': 'Póliza del seguro',
  'client.documents.kind.insurance_renewal_notice': 'Aviso de renovación del seguro',
  'client.documents.kind.mortgage_deed': 'Escritura del préstamo hipotecario',
  'client.documents.kind.notary_invoice': 'Factura de la notaría',
  'client.documents.kind.registry_invoice': 'Factura del registro',
  'client.documents.kind.agency_invoice_mortgage': 'Factura de la gestoría',
  'client.documents.kind.valuation_invoice': 'Factura de la tasación',
  'client.documents.kind.ajd_form': 'Impuesto del préstamo o de la compra (modelo 600)',
  'client.documents.kind.fein': 'Ficha europea de información normalizada (FEIN)',
  'client.documents.kind.fiae': 'Ficha de advertencias estandarizadas (FiAE)',
  'client.documents.kind.transparency_deed': 'Acta notarial previa',
  'client.documents.kind.prepayment_statement': 'Liquidación de una amortización o un cambio',
  'client.documents.kind.electricity_bill': 'Factura de la luz',
  'client.documents.kind.electricity_contract': 'Contrato de la luz',
  'client.documents.kind.price_change_notice': 'Aviso de cambio de precios',
  'client.documents.kind.telecom_bill': 'Factura de teléfono o internet',
  'client.documents.kind.telecom_contract': 'Contrato de teléfono o internet',
  'client.documents.kind.lease': 'Contrato de alquiler',
  'client.documents.kind.rent_update_notice': 'Aviso de subida de la renta',
  'client.documents.kind.rent_receipt': 'Recibo del alquiler',
  'client.documents.kind.rent_receipt_month': 'Recibo de {mes}',
  'client.documents.kind.agency_invoice': 'Factura de la agencia',
  'client.documents.kind.deposit_return': 'Devolución de la fianza',
  'client.documents.source.lease': 'el contrato',
  'client.documents.source.rent_update_notice': 'el aviso de subida',
  'client.documents.source.rent_receipt': 'el recibo',
  'client.documents.source.agency_invoice': 'la factura de la agencia',
  'client.documents.source.deposit_return': 'la devolución de la fianza',
  'client.documents.source.credit_agreement': 'el contrato',
  'client.documents.source.credit_precontract_info': 'la información previa',
  'client.documents.source.amortization_schedule': 'el cuadro de amortización',
  'client.documents.source.early_repayment_statement': 'la liquidación de la amortización',
  'client.documents.source.revolving_agreement': 'el contrato de la tarjeta',
  'client.documents.source.card_statement': 'el extracto',
  'client.documents.source.insurance_policy': 'la póliza',
  'client.documents.source.insurance_renewal_notice': 'el aviso de renovación',
  'client.documents.source.mortgage_deed': 'la escritura',
  'client.documents.source.notary_invoice': 'la factura de la notaría',
  'client.documents.source.registry_invoice': 'la factura del registro',
  'client.documents.source.agency_invoice_mortgage': 'la factura de la gestoría',
  'client.documents.source.valuation_invoice': 'la factura de la tasación',
  'client.documents.source.ajd_form': 'el modelo 600',
  'client.documents.source.fein': 'la FEIN',
  'client.documents.source.fiae': 'la FiAE',
  'client.documents.source.transparency_deed': 'el acta notarial previa',
  'client.documents.source.prepayment_statement': 'la liquidación',
  'client.documents.source.electricity_bill': 'la factura',
  'client.documents.source.electricity_contract': 'el contrato',
  'client.documents.source.price_change_notice': 'el aviso',
  'client.documents.source.telecom_bill': 'la factura',
  'client.documents.source.telecom_contract': 'el contrato',
  'client.documents.agreement_offer': 'El acuerdo que has subido ofrece {importe} en total.',
  'client.documents.conflict':
    '{dato}: los documentos no dicen lo mismo. Se ha usado lo que pone {fuente}; compáralo con los demás.',
  'client.documents.done':
    'Se han leído {n} datos. Pasa por cada hoja y confírmalos antes de revisar: los leídos llevan la marca «Leído del documento».',
  'client.documents.done_one':
    'Se ha leído 1 dato. Pasa por cada hoja y confírmalo antes de revisar: lleva la marca «Leído del documento».',
  'client.documents.done_none':
    'No se ha leído ningún dato que sirva para el formulario. Puedes subir otros documentos o rellenar a mano.',
  'client.documents.holiday_unit':
    'Los documentos no siempre dicen si los días de vacaciones son laborables o naturales: compruébalo en la hoja de vacaciones.',
  'client.documents.done_low':
    'Algún dato se ha leído con confianza baja: compáralo con tus documentos.',
  'client.documents.reads_differ':
    'Algún dato de estos documentos no dice lo mismo que lo leído antes: se ha dejado lo que ya había, con una marca para que lo compares con tus documentos.',
  'client.documents.typed_differs':
    'Algún dato que escribiste no dice lo mismo que estos documentos: se ha dejado lo que escribiste. Compáralo con tus documentos.',
  'client.documents.recalculated':
    'Algunas cifras que salen de tus documentos se han vuelto a calcular con todo lo leído: compruébalas.',
  'client.documents.rows_full':
    'En alguna lista ya no caben todas las filas leídas: se han dejado las que ya tenías y se han añadido las que caben. Compara la lista con tus documentos y completa lo que falte.',
  'client.documents.check.end_before_start':
    'La fecha de baja leída es anterior a la de alta: revisa las dos.',
  'client.documents.check.items_do_not_sum':
    'Las partidas leídas no suman el total del documento: revisa las cifras.',
  'client.documents.check.period_end_before_start':
    'Las fechas del periodo de la nómina no cuadran: revísalas.',
  'client.documents.check.start_after_period_end':
    'La fecha de antigüedad leída es posterior al periodo de la nómina: revísala.',
  'client.documents.check.proration_exceeds_total':
    'La prorrata de pagas extra leída es mayor que el total: revisa el salario.',
  'client.documents.check.contract_end_before_start':
    'Algún contrato de la vida laboral termina antes de empezar: revisa sus fechas.',
  'client.documents.nothing_read':
    'No se ha leído ningún dato, así que esta lectura no cuenta. Puedes cambiar las fotos o páginas que fallan y volver a probar, o rellenar a mano.',
  'client.documents.skipped.line': '{nombre}: {motivo}',
  'client.documents.skipped.done': 'Se ha saltado {nombre}: {motivo}',
  'client.documents.skipped.blurry': 'sale borrosa. Prueba con más luz y el móvil quieto.',
  'client.documents.skipped.dark': 'sale muy oscura. Prueba con más luz.',
  'client.documents.skipped.cropped': 'sale cortada. Prueba a que se vea la hoja entera.',
  'client.documents.skipped.handwritten':
    'parece escrito a mano. Es mejor que escribas los datos tú.',
  'client.documents.skipped.not_labour_document': 'no parece un documento laboral.',
  'client.documents.skipped.not_rental_document': 'no parece un documento del alquiler.',
  'client.documents.skipped.not_credit_document': 'no parece un documento del crédito.',
  'client.documents.skipped.not_insurance_document': 'no parece un documento del seguro.',
  'client.documents.skipped.not_mortgage_document': 'no parece un documento de la hipoteca.',
  'client.documents.skipped.not_electricity_document': 'no parece un documento de la luz.',
  'client.documents.skipped.not_telecom_document': 'no parece un documento de teléfono o internet.',
  'client.documents.missing_key_page':
    'No se ha encontrado {pagina}. Si tu escritura la tiene, puede que esa página no esté entre las que has subido: {pista}',
  'client.documents.key_page.expenses_clause': 'la cláusula de gastos de tu escritura',
  'client.documents.key_page_hint.expenses_clause':
    'suele estar entre las cláusulas financieras, con un título como «Gastos», y dice quién paga la notaría, el registro, la gestoría, la tasación y los impuestos. Puedes añadirla con «Subir más documentos».',
  'client.documents.skipped.foreign_jurisdiction':
    'es de otro país. Esta revisión aplica la ley española.',
  'client.documents.skipped.unknown_format': 'es un tipo de documento que no se reconoce.',
  'client.documents.skipped.no_data': 'no trae datos que use esta revisión.',
  'client.documents.skipped.unread': 'no se ha podido leer.',
  'client.documents.quality.dark': '{nombre} se ve muy oscura.',
  'client.documents.quality.blurry': '{nombre} se ve borrosa.',
  'client.documents.quality.small': '{nombre} es muy pequeña: puede que la letra no se lea.',
  'client.documents.quality.ask_one': '¿La repites?',
  'client.documents.quality.ask_many': '¿Las repites?',
  'client.documents.error.consent_missing': 'Para leer los documentos hace falta tu consentimiento',
  'client.documents.error.method_not_allowed':
    'No se ha podido leer el documento. Prueba otra vez o rellena a mano.',
  'client.documents.error.invalid_request':
    'No se ha podido leer el documento. Prueba otra vez o rellena a mano.',
  'client.documents.error.payload_too_large':
    'Los archivos ocupan demasiado para enviarlos juntos. Quita alguna foto y prueba otra vez. Si tienes algún documento en PDF, súbelo en PDF y no en foto: sus páginas pesan menos.',
  'client.documents.error.no_files': 'Añade al menos una foto o un PDF',
  'client.documents.error.too_many_files': 'Como mucho 25 fotos o páginas de PDF en total',
  'client.documents.error.unsupported_media_type':
    'Ese tipo de archivo no se puede leer. Sube fotos o PDF.',
  'client.documents.error.image_unreadable':
    'Alguna foto no se puede abrir. Prueba a hacerla de nuevo o a subirla en otro formato.',
  'client.documents.error.image_too_large':
    'Alguna foto es demasiado grande. Prueba otra vez; se reduce antes de enviarla.',
  'client.documents.error.pdf_unreadable':
    'Este PDF no se puede abrir: puede estar dañado. Prueba a descargarlo otra vez o sube fotos de sus páginas.',
  'client.documents.error.pdf_encrypted':
    'Este PDF está protegido con contraseña y no se puede abrir aquí. Sube fotos de sus páginas.',
  'client.documents.error.pdf_too_slow':
    'Este PDF tarda demasiado en abrirse aquí. Sube fotos de sus páginas.',
  'client.documents.error.pdf_too_large':
    'Un PDF pesa demasiado para abrirlo aquí. Sube fotos de las páginas con datos.',
  'client.documents.error.document_too_dense':
    'Los documentos tienen demasiado texto para leerlos de una vez. Sube solo las páginas con los datos.',
  'client.documents.error.captcha_failed':
    'No se ha podido comprobar que no eres un robot. Prueba otra vez.',
  'client.documents.error.daily_limit_reached':
    'Ya has usado las 2 lecturas gratis de hoy. Puedes rellenar a mano o volver mañana.',
  'client.documents.error.pass_invalid':
    'Tu pase ya no sirve para leer documentos en este navegador; el informe y la carta siguen disponibles hasta que caduque. Prueba otra vez con una lectura gratis o rellena a mano.',
  'client.documents.error.pass_expired':
    'Tu pase ha caducado y se ha quitado de este navegador. Prueba otra vez con una lectura gratis o rellena a mano.',
  'client.documents.error.pass_exhausted':
    'Ya has usado las 15 lecturas de tu pase. Puedes rellenar a mano; el informe y la carta siguen disponibles.',
  'client.documents.error.pass_revoked':
    'Este pase ya no vale porque su pago se devolvió o se anuló. Puedes rellenar a mano.',
  'client.documents.error.pass_unconfirmed':
    'No hemos podido comprobar tu pase ahora mismo. Prueba otra vez en un momento.',
  'client.documents.error.document_unreadable':
    'No se han podido leer los documentos. Prueba con fotos más nítidas o rellena a mano.',
  'client.documents.error.model_unavailable':
    'La lectura no está disponible ahora mismo. Prueba más tarde o rellena a mano.',
  'client.documents.error.session_not_found': 'No encontramos ese pago.',
  'client.documents.error.session_mismatch':
    'Ese pago no se hizo desde este navegador, y el pase solo se recupera en el navegador con el que se pagó. Para devoluciones o quejas, escribe a hola@eslojusto.es.',
  'client.documents.error.payment_not_complete':
    'El pago aún no está completo. Si acabas de pagar, prueba en un momento.',
  'client.documents.error.price_mismatch':
    'Ese pago no corresponde al pase. Escribe a hola@eslojusto.es con el justificante.',
  'client.documents.error.payment_provider_unavailable':
    'El pago no está disponible ahora mismo. Prueba más tarde.',
  'client.documents.error.service_unavailable':
    'El servicio está ocupado o no responde ahora mismo. Prueba otra vez en unos minutos o rellena a mano.',
  'client.documents.error.network_error':
    'No hay conexión con el servicio. Comprueba tu conexión y prueba otra vez.',
  'client.documents.error.unexpected_response':
    'La respuesta del servicio no se entiende. Prueba otra vez o rellena a mano.',
  'client.documents.error.captcha_unavailable':
    'No se ha podido cargar la comprobación de que no eres un robot. Prueba otra vez o rellena a mano.',
  'client.documents.error.file_type': 'Solo se pueden subir fotos o PDF',
  'client.documents.error.checkout_unavailable':
    'No se ha podido abrir el pago. Prueba otra vez en un momento.',
  'client.documents.error.no_checkout':
    'No hay ningún pago hecho desde este navegador. El pase solo se recupera en el navegador con el que se pagó. Para devoluciones o quejas, escribe a hola@eslojusto.es.',
  'client.documents.pass.waiver_missing': 'Marca la casilla para seguir',
  'client.documents.pass.redirecting': 'Abriendo el pago de Stripe…',
  'client.documents.pass.checking': 'Comprobando el pago…',
  'client.documents.pass.issued': 'Pago recibido. Ya puedes descargar el informe y la carta.',
  'client.documents.pass.valid_until': 'Tu pase vale hasta el {fecha}.',
  'client.documents.pass.renewed': 'Tu pase se ha renovado. Prueba otra vez a leer los documentos.',
  'client.documents.pass.generating': 'Preparando el PDF…',
  'client.documents.pass.generated': 'PDF listo.',
  'client.documents.verify.checking': 'Comprobando tu pase…',
  'client.documents.verify.unavailable':
    'No hemos podido comprobar tu pase ahora mismo. Prueba otra vez en un momento.',
  'client.documents.verify.pass_invalid':
    'Este pase no es válido y se ha quitado de este navegador.',
  'client.documents.verify.pass_invalid_recoverable':
    'Este pase no es válido y se ha quitado de este navegador. Como pagaste desde aquí, puedes recuperarlo en «¿Ya has pagado?».',
  'client.documents.verify.pass_expired': 'Tu pase ha caducado y se ha quitado de este navegador.',
  'client.documents.verify.pass_revoked':
    'Este pase ya no vale porque su pago se devolvió o se anuló, y se ha quitado de este navegador.',
  'client.documents.notice.full':
    'Descarga ahora tu informe y tu carta y guárdalos: no guardamos tu revisión en ningún sitio. Durante 7 días, en este navegador, puedes corregir tus datos y volver a descargarlos sin pagar otra vez.',
  'client.documents.notice.done':
    'Informe y carta descargados. Guárdalos: no guardamos tu revisión.',
  'client.documents.pass.lost':
    'Hemos vuelto del pago, pero la revisión no se ha podido recuperar. Repítela y aparecerán las descargas.',

  'client.documents.report.title': 'Revisión de tu finiquito',
  'client.documents.report.generated': 'eslojusto.es · {fecha}',
  'client.documents.report.intro':
    'Este informe compara tu finiquito con el mínimo que marca la ley, partida por partida, con los datos que confirmaste en la revisión. Informa sobre la ley y no es asesoramiento jurídico.',
  'client.documents.report.your_data': 'Tus datos',
  'client.documents.report.cause': 'Causa',
  'client.documents.report.start': 'Fecha de alta',
  'client.documents.report.end': 'Fecha de baja',
  'client.documents.report.salary': 'Salario bruto mensual',
  'client.documents.report.extra_pay': 'Pagas extra',
  'client.documents.report.extra_pay_prorated': 'Prorrateadas en la nómina',
  'client.documents.report.extra_pay_apart': '{n} pagas de {importe}',
  'client.documents.report.holidays': 'Vacaciones',
  'client.documents.report.holidays_text':
    '{anuales} días {unidad} al año; {disfrutados} disfrutados',
  'client.documents.report.holidays_unknown':
    '{anuales} días {unidad} al año; disfrutados, sin dato',
  'client.documents.report.cause.resignation': 'Baja voluntaria (dimisión)',
  'client.documents.report.cause.fixed_term_end': 'Fin de contrato temporal',
  'client.documents.report.cause.objective_dismissal': 'Despido objetivo',
  'client.documents.report.cause.unfair_dismissal': 'Despido improcedente',
  'client.documents.report.cause.disciplinary_dismissal': 'Despido disciplinario',
  'client.documents.report.cause.collective_dismissal': 'Despido colectivo (ERE)',
  'client.documents.report.cause.unknown': 'Sin indicar',
  'client.documents.report.fixed_term.production_circumstances': 'eventual',
  'client.documents.report.fixed_term.replacement': 'de sustitución',
  'client.documents.report.fixed_term.training': 'formativo',
  'client.documents.report.items': 'Partida por partida',
  'client.documents.report.employer': 'En tu finiquito',
  'client.documents.report.how': 'Cómo se calcula',
  'client.documents.report.sources': 'Fuentes',
  'client.documents.report.unchecked': 'Lo que esta revisión no comprueba',
  'client.documents.report.benefit': 'Tu paro (estimación)',
  'client.documents.report.footer':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Cifras según la ley en vigor el {fecha}.',
  'client.documents.report.page': 'Página {n} de {total}',
  'client.documents.report.filename': 'eslojusto-informe-finiquito.pdf',

  'client.documents.letter.title': 'Recibí no conforme',
  'client.documents.letter.name': 'Nombre y apellidos',
  'client.documents.letter.id': 'DNI o NIE',
  'client.documents.letter.company': 'Empresa',
  'client.documents.letter.body':
    'He recibido la propuesta de liquidación (finiquito) por el fin de mi contrato, con fecha de baja el {fecha}, y hago constar que no estoy conforme con estas cantidades:',
  'client.documents.letter.body_general':
    'He recibido la propuesta de liquidación (finiquito) por el fin de mi contrato, con fecha de baja el {fecha}, y hago constar que la recibo sin mostrar mi conformidad con su contenido.',
  'client.documents.letter.credit':
    '{partida}: la propuesta recoge {empresa} y el mínimo legal es {minimo}; faltan {diferencia}.',
  'client.documents.letter.deduction':
    '{partida}: la propuesta descuenta {empresa} y el máximo legal es {maximo}; sobran {diferencia}.',
  'client.documents.letter.closing':
    'Este recibí deja constancia de que he recibido el documento, no de que esté de acuerdo con sus cantidades.',
  'client.documents.letter.place_date': 'En {lugar}, a {fecha}',
  'client.documents.letter.place_blank': '____________________',
  'client.documents.letter.date_blank': '____ de ____________________ de ________',
  'client.documents.letter.glyph_warning':
    'Algunas letras no se pueden escribir en la carta: se deja la línea en blanco para escribirlo a mano.',
  'client.documents.letter.id_warning':
    'No parece un DNI ni un NIE: revísalo. La carta se descarga igualmente.',
  'client.documents.letter.received': 'Recibí no conforme,',
  'client.documents.letter.filename': 'eslojusto-recibi-no-conforme.pdf',
  'home.insurance_citation': 'Ley de Contrato de Seguro · Ley 22/2007 · Real Decreto-ley 44/2026',
  'home.mortgage_citation': 'Ley 5/2019 de crédito inmobiliario · Ley 41/2007',
  'home.credit_citation':
    'Ley 16/2011 y Real Decreto-ley 44/2026 de crédito al consumo · tipos medios del Banco de España',
  'home.rent_citation': 'Ley de Arrendamientos Urbanos · Ley 12/2023 · IRAV e IPC del INE',
  'home.beta': 'Beta',

  'home.contract_citation': 'Estatuto de los Trabajadores · SMI 2026 · RD 723/2026',
  'home.household': 'Empleada de hogar',
  'home.household_situation': 'Trabajas en una casa: tu sueldo y el desistimiento frente a la ley',
  'home.household_citation': 'RD 1620/2011 · RDL 16/2022 · SMI de cada año',

  'employment.title': 'Revisa tu contrato de trabajo: SMI, temporalidad y prueba',
  'employment.description':
    'Comprueba tu contrato de trabajo frente a la ley: salario y SMI, temporalidad, periodo de prueba, jornada, vacaciones y cláusulas, con su artículo.',
  'employment.h1': 'Comprueba si tu contrato de trabajo es justo',
  'employment.lead':
    'Revisa tu contrato punto por punto frente al Estatuto de los Trabajadores y el SMI: qué queda por debajo de lo que garantiza la ley o por encima de sus límites, con el artículo al lado.',
  'employment.beta': 'Beta',
  'employment.beta_note':
    'Sección en pruebas. Tu convenio colectivo puede mejorar lo que dice la ley: lo que depende de él se dice siempre.',
  'employment.no_js':
    'La revisión necesita JavaScript. Se hace entera en tu dispositivo y lo que escribes no sale de él.',
  'employment.reviewed': 'Revisado el {fecha}',
  'employment.app_name': 'Revisión de contrato de trabajo',

  'employment.guide.title': 'Qué garantiza la ley en tu contrato de trabajo',
  'employment.guide.lead':
    'Las reglas con las que la revisión compara cada punto de tu contrato, con la norma de cada una y su texto en el BOE. Tu convenio colectivo puede mejorarlas: lo que depende de él se dice siempre.',
  'employment.guide.sources': 'Fuentes',
  'employment.guide.source_et': 'Estatuto de los Trabajadores (BOE)',
  'employment.guide.source_smi': 'SMI de {anio} (BOE)',
  'employment.guide.source_rd723': 'Real Decreto 723/2026 (BOE)',
  'employment.guide.who': 'Quién está detrás',
  'employment.guide.norms': 'Normas',
  'employment.guide.norm.upcoming': 'en vigor desde el {fecha}',
  'employment.guide.norm.ended': 'con efectos hasta el {fecha}',
  'employment.guide.norm.never_applied': 'derogada antes de aplicarse',
  'employment.guide.norm_clause_upcoming': '{norma}, que entra en vigor el {desde},',
  'employment.guide.norm_clause_pending_validation':
    '{norma}, en vigor desde el {desde} y pendiente de convalidación,',
  'employment.guide.norm_repealed':
    'La norma {norma} se aplicó del {desde} al {hasta} y después se derogó: la revisión ya no la aplica.',
  'employment.guide.norm_never':
    'La norma {norma} no llegó a aplicarse: se derogó antes de entrar en vigor.',
  'employment.guide.quote_link': 'Texto en el BOE: {cita}',

  'employment.guide.minimum_wage.title': 'Salario mínimo (SMI) de cada año',
  'employment.guide.minimum_wage.lead':
    'El Gobierno fija cada año el salario mínimo interprofesional por real decreto (art. 27.1). Es para la jornada completa y cuenta lo que cobras en un año: ningún salario puede quedar por debajo, salvo que trabajes menos horas.',
  'employment.guide.minimum_wage.table': 'El SMI de cada año, a jornada completa',
  'employment.guide.minimum_wage.year': 'Año',
  'employment.guide.minimum_wage.monthly': 'Al mes, en 14 pagas',
  'employment.guide.minimum_wage.twelve': 'Al mes, en 12 pagas',
  'employment.guide.minimum_wage.annual': 'Al año',
  'employment.guide.minimum_wage.daily': 'Al día',
  'employment.guide.minimum_wage.norm': 'Norma',
  'employment.guide.minimum_wage.twelve_note':
    'La cifra en 12 pagas es la anual dividida entre 12: los reales decretos dan la de 14 pagas y la anual.',
  'employment.guide.minimum_wage.current':
    'En {anio}, el SMI es de {mensual} al mes en 14 pagas, {anual} al año, o {doce} al mes si cobras en 12 pagas. Lo fija {norma}, publicado en el BOE el {publicado} y con efectos desde el {efectos}.',
  'employment.guide.minimum_wage.not_published':
    'El SMI de {anio} aún no se ha publicado en el BOE. Hasta que salga, la revisión usa el de {referencia} solo como referencia y no da diferencia para {anio}.',
  'employment.guide.minimum_wage.prorata':
    'A tiempo parcial, el mínimo se cobra en proporción a tu jornada (art. 1 de cada real decreto del SMI): con 20 horas a la semana frente a 40, la mitad. La revisión hace la proporción con la jornada completa de tu convenio si la metes; si no, con las 40 horas de la ley.',
  'employment.guide.minimum_wage.temporary':
    'Cuando los servicios a una misma empresa no pasan de 120 días, cada real decreto del SMI fija un mínimo por jornada legal que incluye la parte de los domingos, los festivos y las pagas extra: {diario} en {anio} (art. 4.1). La revisión lo aplica cuando el contrato paga por días.',

  'employment.guide.what_counts.title': 'Qué cuenta para el SMI',
  'employment.guide.what_counts.lead':
    'El SMI se compara con lo que cobras en un año: el salario base, los complementos fijos y las pagas extra, aunque vayan prorrateadas.',
  'employment.guide.what_counts.in_kind':
    'El salario en especie, como una vivienda o un vehículo, no puede pasar del 30 % de lo que cobras ni bajar de la cifra del SMI lo que cobras en dinero (art. 26.1).',
  'employment.guide.what_counts.absorption':
    'Cuando sube el SMI, un salario que en su conjunto y en cómputo anual ya era más alto no tiene que subir (art. 27.1).',
  'employment.guide.what_counts.review':
    'La revisión suma el salario base, los complementos fijos y las pagas extra. Deja fuera los complementos variables, las horas extra, las dietas y el salario en especie, y lo dice. Si no sabes si un complemento es fijo o variable, da las dos cuentas.',

  'employment.guide.modalities.title': 'Tipos de contrato desde la reforma de 2022',
  'employment.guide.modalities.lead':
    'Desde el {desde}, un contrato de trabajo se presume indefinido. Un contrato temporal solo cabe por circunstancias de la producción o para sustituir a otra persona, y tiene que explicar con precisión su causa, las circunstancias que la justifican y su relación con la duración (art. 15.1):',
  'employment.guide.modalities.production':
    'Por circunstancias de la producción: hasta 6 meses, o hasta un año si lo amplía tu convenio sectorial, con una sola prórroga dentro de ese máximo (art. 15.2).',
  'employment.guide.modalities.occasional':
    'Para situaciones ocasionales y previsibles de corta duración, la empresa puede usarlo hasta 90 días en el año natural, que no pueden ser seguidos (art. 15.2).',
  'employment.guide.modalities.agrifood':
    'En los sectores agrario y agroalimentario, {norma} amplía ese límite a 120 días.',
  'employment.guide.modalities.replacement':
    'De sustitución: para cubrir a una persona con derecho a reserva de su puesto, con su nombre y la causa en el contrato, o hasta 3 meses, o el plazo menor de tu convenio, para cubrir un puesto durante un proceso de selección o promoción (art. 15.3).',
  'employment.guide.modalities.discontinuous':
    'Fijo discontinuo: es indefinido, para trabajos de temporada o que se repiten con periodos sin actividad. El contrato dice el periodo de actividad, la jornada y su distribución, aunque sea de forma estimada (art. 16.2).',
  'employment.guide.modalities.training':
    'Formativos: el de formación en alternancia dura entre 3 meses y 2 años, y el de práctica profesional entre 6 meses y un año (art. 11).',
  'employment.guide.modalities.abolished':
    'Los contratos de obra o servicio y los eventuales por circunstancias de la producción desaparecieron con la reforma: los hechos antes del 31 de diciembre de 2021 siguen sus reglas anteriores hasta su duración máxima (disposición transitoria 3.ª del Real Decreto-ley 32/2021), y los hechos del 31 de diciembre de 2021 al 30 de marzo de 2022 también, pero sin pasar de 6 meses (disposición transitoria 4.ª).',
  'employment.guide.modalities.written':
    'La ley pide por escrito, entre otros, los contratos de prácticas y para la formación y el aprendizaje, a tiempo parcial, fijos discontinuos, de relevo y de trabajo a distancia, y los temporales de más de cuatro semanas (art. 8.2).',
  'employment.guide.modalities.before_reform':
    'En un contrato que empezó antes del {desde}, la revisión comprueba todo lo demás y dice que su temporalidad no se revisa en esta versión.',

  'employment.guide.permanent.title': 'Cuándo un contrato temporal pasa a fijo',
  'employment.guide.permanent.lead':
    'Un contrato temporal tiene que cumplir el artículo 15 del Estatuto: una causa de producción o de sustitución explicada con precisión, y su duración máxima. La revisión no decide tu caso: cita lo que dice la ley. Si tu contrato no lo cumple:',
  'employment.guide.permanent.chaining':
    'Con varios contratos: si en un periodo de 24 meses has tenido contratos durante más de 18, seguidos o no, con la misma empresa o grupo de empresas, mediante dos o más contratos por circunstancias de la producción, también a través de una ETT:',
  'employment.guide.permanent.not_written':
    'Y si un contrato que la ley pide por escrito no se hizo por escrito:',
  'employment.guide.permanent.quote_15_4':
    'El artículo 15.4 del Estatuto de los Trabajadores dice:',
  'employment.guide.permanent.quote_15_5':
    'El artículo 15.5 del Estatuto de los Trabajadores dice:',
  'employment.guide.permanent.quote_8_2': 'El artículo 8.2 del Estatuto de los Trabajadores dice:',
  'employment.guide.permanent.certificate':
    'Puedes pedir por escrito al servicio público de empleo un certificado de los contratos temporales que has tenido (art. 15.9). Con tu vida laboral, la revisión suma tus contratos para el límite de 18 meses dentro de 24.',
  'employment.guide.permanent.review':
    'Cuando la cuenta depende de algo que no se sabe, como qué contrato anterior a la reforma cuenta, la revisión da las dos lecturas y no cita el paso a fijo hasta que coinciden.',

  'employment.guide.trial.title': 'Periodo de prueba',
  'employment.guide.trial.lead':
    'El periodo de prueba solo cabe si se pacta por escrito. En un contrato que empezó desde el 19 de noviembre de 2026, estos son los máximos, y tu convenio solo puede fijar uno más largo si lo justifica por la naturaleza del puesto, por tu interés o para valorarte tras una suspensión del contrato. En uno anterior, valen los límites de tu convenio y, si no dice nada, estos (art. 14.1):',
  'employment.guide.trial.technicians': '6 meses para técnicos titulados.',
  'employment.guide.trial.others': '2 meses para el resto.',
  'employment.guide.trial.small_company':
    '3 meses para quien no es técnico titulado en una empresa de menos de 25 personas en plantilla.',
  'employment.guide.trial.temporary':
    'En un contrato temporal desde el 19 de noviembre de 2026, 1 mes si dura 6 meses o más, y la parte proporcional si dura menos: en uno de 3 meses, medio mes. En uno anterior, 1 mes si duraba 6 meses o menos, salvo que el convenio diga otra cosa.',
  'employment.guide.trial.void':
    'No cabe periodo de prueba si ya habías hecho las mismas funciones en la empresa, con cualquier contrato (art. 14.1).',
  'employment.guide.trial.training':
    'En un contrato de formación en alternancia no hay periodo de prueba (art. 11.2.l); en uno de práctica profesional, como mucho 1 mes, salvo que el convenio diga otra cosa (art. 11.3.e). Y quien sigue en la empresa tras un contrato formativo no hace un periodo de prueba nuevo (art. 11.4.g).',

  'employment.guide.working_time.title': 'Jornada y descansos',
  'employment.guide.working_time.lead':
    'La jornada máxima sigue en 40 horas semanales de trabajo efectivo, de media en el año (art. 34.1). Además:',
  'employment.guide.working_time.daily':
    'Como mucho 9 horas ordinarias al día, salvo que tu convenio o un acuerdo de empresa las repartan de otra forma (art. 34.3).',
  'employment.guide.working_time.rest':
    'Al menos 12 horas entre el final de una jornada y el inicio de la siguiente (art. 34.3).',
  'employment.guide.working_time.weekly_rest':
    'Un descanso semanal de día y medio seguido, que puede acumularse en periodos de hasta 14 días (art. 37.1).',
  'employment.guide.working_time.break':
    'Una pausa de al menos 15 minutos cuando la jornada seguida pasa de 6 horas (art. 34.4).',
  'employment.guide.working_time.night':
    'Quien trabaja de noche no pasa de 8 horas al día de media en 15 días ni hace horas extra (art. 36.1).',
  'employment.guide.working_time.overtime':
    'Como mucho 80 horas extra al año, sin contar las compensadas con descanso en los 4 meses siguientes. Se pagan al menos como la hora ordinaria o se compensan con descanso, y son voluntarias salvo que las pacte el convenio o el contrato (art. 35).',
  'employment.guide.working_time.record':
    'La empresa registra cada día el inicio y el final de tu jornada (art. 34.9). Algunos sectores y los cambios de turno tienen reglas especiales sobre jornada y descansos (Real Decreto 1561/1995); la revisión las nombra cuando pueden aplicarse.',

  'employment.guide.part_time.title': 'Tiempo parcial',
  'employment.guide.part_time.lead':
    'Un contrato a tiempo parcial dice las horas de trabajo y cómo se reparten; si no lo dice, se presume a jornada completa, salvo prueba en contrario (art. 12.4.a). La empresa registra tus horas cada día y te da el resumen del mes con la nómina (art. 12.4.c).',
  'employment.guide.part_time.overtime':
    'A tiempo parcial no se hacen horas extra, salvo para prevenir o reparar daños urgentes (arts. 12.4.c y 35.3).',
  'employment.guide.part_time.complementary':
    'Las horas complementarias se pactan por escrito y solo con 10 horas semanales o más de media en el año. No pasan del 30 % de las horas ordinarias, o del porcentaje que fije el convenio, de entre el 30 % y el 60 %, y te las avisan con al menos 3 días de antelación, salvo que el convenio fije menos (art. 12.5).',
  'employment.guide.part_time.voluntary':
    'En un contrato indefinido, la empresa puede ofrecerte además horas complementarias voluntarias, hasta el 15 %, o el 30 % si lo fija el convenio (art. 12.5.g).',

  'employment.guide.holidays_pay.title': 'Vacaciones y pagas extra',
  'employment.guide.holidays_pay.holidays':
    'Las vacaciones son al menos 30 días naturales al año, retribuidos; el convenio o el contrato pueden dar más (art. 38.1). En un contrato de menos de un año corresponde la parte proporcional, aunque el art. 38.1 no lo dice expresamente.',
  'employment.guide.holidays_pay.money':
    'Mientras sigue el contrato, las vacaciones no se pueden cambiar por dinero (art. 38.1).',
  'employment.guide.holidays_pay.extra_pays':
    'Hay dos pagas extra al año: una en Navidad y la otra en el mes que fije el convenio o un acuerdo entre la empresa y los representantes de los trabajadores. Su importe lo fija el convenio, que también puede prorratearlas en las doce mensualidades (art. 31).',
  'employment.guide.holidays_pay.public_holidays':
    'Además, hay hasta 14 fiestas laborales al año, retribuidas y que no se recuperan (art. 37.2).',

  'employment.guide.clauses.title': 'Cláusulas',
  'employment.guide.clauses.lead': 'Algunas cláusulas tienen límites en la ley:',
  'employment.guide.clauses.non_compete':
    'No competencia después del contrato: como mucho 2 años para técnicos y 6 meses para el resto, y solo si la empresa tiene un interés efectivo y te paga una compensación económica adecuada (art. 21.2).',
  'employment.guide.clauses.exclusivity':
    'Plena dedicación a una sola empresa: se pacta con una compensación económica expresa (art. 21.1). Fuera de ese pacto, desde el 19 de noviembre de 2026 la empresa no puede prohibirte ni limitarte trabajar para otras, salvo por causas objetivas como la seguridad, la confidencialidad o un conflicto de intereses.',
  'employment.guide.clauses.retention':
    'Permanencia: solo tras una especialización profesional pagada por la empresa, como mucho 2 años y siempre por escrito (art. 21.4).',
  'employment.guide.clauses.waiver':
    'Renuncias: los derechos que la ley reconoce como de derecho necesario no se pueden renunciar, ni antes ni después de tenerlos (art. 3.5). Si una cláusula no vale, se sustituye por lo que dice la ley y el resto del contrato sigue valiendo (art. 9.1).',
  'employment.guide.clauses.remote':
    'Teletrabajo: con trabajo a distancia regular, {norma} pone a cargo de la empresa los gastos de equipos, herramientas y medios (art. 12).',
  'employment.guide.clauses.review':
    'La revisión mira la letra de cada cláusula que confirmas: su duración, si prevé una compensación y si consta por escrito. No valora si una compensación es adecuada ni si la empresa tiene un interés efectivo.',

  'employment.guide.information.title': 'Qué tiene que darte la empresa por escrito',
  'employment.guide.information.lead':
    'Desde el {desde}, {norma} dice que la empresa tiene que darte por escrito los elementos esenciales de tu relación laboral (art. 3.2):',
  'employment.guide.information.when':
    'Si tu relación empezó desde ese día, tenía que dártelos antes de empezar (art. 7.1). Si ya estaba en marcha, puedes pedirlos por escrito y la empresa tiene 30 días hábiles para dártelos (disposición transitoria única). No se aplica a relaciones de cuatro semanas o menos (art. 2.2).',
  'employment.guide.information.review':
    'Algunos puntos pueden remitir a la ley o al convenio. La revisión te pregunta por cada uno y dice cuáles faltan.',

  'employment.guide.agreement.title': 'Cómo encontrar tu convenio',
  'employment.guide.agreement.lead':
    'Desde el {desde}, la empresa tiene que informarte por escrito de qué convenio se aplica, con su código y su fecha de publicación (art. 3.2.o del {nombre}).',
  'employment.guide.agreement.binding':
    'Tu convenio colectivo fija tu salario por categoría, tus pluses, tu jornada y muchas de las duraciones de esta página, y obliga a la empresa dentro de su ámbito (art. 82.3).',
  'employment.guide.agreement.where':
    'Los convenios se publican en el BOE, si son estatales, o en el boletín oficial de tu comunidad o tu provincia, y están en REGCON, el registro público de convenios del Ministerio de Trabajo, donde se buscan por nombre, sector o código.',
  'employment.guide.agreement.review':
    'La revisión no lee convenios ni sus tablas: si metes el salario de tu categoría según tu convenio, lo compara como dato tuyo.',

  'employment.guide.faq': 'Preguntas frecuentes',
  'employment.faq.minimum_wage': '¿Cuál es el salario mínimo en {anio}?',
  'employment.faq.minimum_wage_answer':
    'En {anio}, el salario mínimo interprofesional (SMI) es de {mensual} al mes en 14 pagas, {anual} al año. Si cobras en 12 pagas, equivale a {doce} al mes, y por días es de {diario}. Lo fija el {norma}, con efectos desde el {efectos}. Es para la jornada completa: con menos horas se cobra en proporción.',
  'employment.faq.minimum_wage_not_published':
    'El SMI de {anio} aún no se ha publicado en el BOE. El último publicado es el de {referencia}: {mensual} al mes en 14 pagas, {anual} al año. Mientras no salga el de {anio}, la revisión lo usa solo como referencia y no da diferencia para {anio}.',
  'employment.faq.part_time': '¿Cómo se calcula el SMI si trabajo a tiempo parcial?',
  'employment.faq.part_time_answer':
    'En proporción a tu jornada: el SMI es para la jornada completa, y con menos horas se cobra a prorrata (art. 1 de cada real decreto del SMI). Por ejemplo, con 20 horas a la semana frente a 40, en {anio} el mínimo es la mitad: {mitad} al año. La revisión hace la proporción con la jornada completa de tu convenio si la metes; si no, con las 40 horas de la ley.',
  'employment.faq.temporary': '¿Cuánto puede durar un contrato temporal?',
  'employment.faq.temporary_answer':
    'Por circunstancias de la producción, hasta 6 meses, o hasta un año si lo amplía tu convenio sectorial, con una sola prórroga dentro de ese máximo; para situaciones ocasionales y previsibles, la empresa puede usarlo hasta 90 días en el año natural, no seguidos. De sustitución, mientras dura la ausencia de la persona a la que sustituyes, o hasta 3 meses para cubrir un puesto durante un proceso de selección (art. 15). Si en 24 meses has tenido contratos durante más de 18 con la misma empresa o grupo, mediante dos o más contratos por circunstancias de la producción, el artículo 15.5 del Estatuto de los Trabajadores dice que esas personas «adquirirán la condición de personas trabajadoras fijas».',
  'employment.faq.trial': '¿Cuánto puede durar el periodo de prueba?',
  'employment.faq.trial_answer':
    'Solo cabe si se pacta por escrito. Como mucho 6 meses para técnicos titulados y 2 meses para el resto, o 3 en empresas de menos de 25 personas; en un contrato temporal, 1 mes si dura 6 meses o más y la parte proporcional si dura menos. Desde el 19 de noviembre de 2026, tu convenio solo puede alargarlo si lo justifica. En los contratos anteriores, los límites los fijaba el convenio, y en uno temporal de 6 meses o menos era 1 mes. Si ya habías hecho las mismas funciones en la empresa, no cabe (art. 14.1). En un contrato de formación en alternancia no hay periodo de prueba (art. 11.2.l).',
  'employment.faq.holidays': '¿Cuántas vacaciones me corresponden?',
  'employment.faq.holidays_answer':
    'Al menos 30 días naturales al año, retribuidos; tu convenio o tu contrato pueden dar más (art. 38.1). Si tu contrato dura menos de un año, te corresponde la parte proporcional, aunque el art. 38.1 no lo dice expresamente. Mientras sigue el contrato, las vacaciones no se pueden cambiar por dinero.',
  'employment.faq.information': '¿Qué información me tiene que dar la empresa?',
  'employment.faq.information_answer':
    'Desde el {desde}, {norma} dice que la empresa tiene que darte por escrito los elementos esenciales de tu relación laboral: quiénes son las partes, el puesto y la categoría, el salario y sus complementos, la jornada y las vacaciones, el periodo de prueba, el convenio colectivo con su código y cómo termina el contrato, entre otros. Si tu relación empezó desde ese día, antes de empezar; si ya estaba en marcha, puedes pedirlos por escrito y la empresa tiene 30 días hábiles. No se aplica a relaciones de cuatro semanas o menos.',
  'employment.faq.january': '¿Qué pasa en enero antes de que salga el nuevo SMI?',
  'employment.faq.january_answer':
    'Cada año, el SMI lo fija un real decreto. El de {anio} se publicó en el BOE el {publicado}, con efectos desde el {efectos}. Hasta que sale el del año, la revisión no pone una cifra que aún no existe: dice que el SMI de ese año aún no se ha publicado, usa el último publicado solo como referencia y no da diferencia para ese año. Cuando sale en el BOE, la revisión compara ese año también.',
  'employment.faq.documents': '¿Qué pasa con mis documentos?',
  'employment.faq.documents_answer':
    'Si subes tu contrato y, si los tienes, tus nóminas, la oferta de empleo o tu vida laboral, se envían cifrados a un servidor de Amazon Web Services en España, que se los pasa a un modelo de IA (Claude, de Anthropic, a través de Amazon Bedrock) dentro de la Unión Europea. El modelo indica qué es cada página y copia solo los datos que necesita el formulario. Tiene orden de no copiar nombres de personas, DNI, NIE, número de la Seguridad Social, domicilios, cuentas, teléfonos ni correos, ni nada sobre discapacidad, salud, bajas o afiliación sindical, como la cuota del sindicato de una nómina. El servidor descarta cualquier texto copiado que aún lleve un DNI, un número de la Seguridad Social, una cuenta, un correo o un teléfono, o que hable de salud, bajas, discapacidad, sindicatos o embargos. No se guarda nada: los documentos se procesan en memoria y se descartan. Si prefieres no subir nada, puedes escribir los datos y nada sale de tu dispositivo.',
  'employment.faq.pass': '¿Qué incluye el pase de 4,99 €?',
  'employment.faq.pass_answer':
    'El pase vale para cualquier revisión durante 7 días, también las del finiquito y el alquiler, y solo en el navegador con el que pagas. En la del contrato te enseña el cálculo paso a paso de cada punto y te deja descargar el informe en PDF y la carta a la empresa sobre lo que no coincide con la ley. En esos días puedes rehacer o corregir tu revisión y leer hasta 15 paquetes de documentos sin pagar otra vez. La carta para pedir la información por escrito y la petición del certificado de contratos temporales se descargan gratis. No guardamos tu revisión en ningún sitio: en otro dispositivo, en una ventana privada o si borras los datos de navegación, el pase se pierde.',

  'employment.form_aria': 'Revisión del contrato de trabajo',
  'employment.tab.relacion': 'Relación',
  'employment.tab.modalidad': 'Contrato',
  'employment.tab.salario': 'Salario',
  'employment.tab.jornada': 'Jornada',
  'employment.tab.prueba': 'Condiciones',
  'employment.tab.resultado': 'Resultado',
  'employment.choose': 'Elige uno',
  'employment.answer.yes': 'Sí',
  'employment.answer.no': 'No',
  'employment.answer.unknown': 'No lo sé',
  'employment.rows.full': 'Has llegado al máximo de filas de esta lista.',

  'employment.relation.question': 'Tu relación laboral',
  'employment.relation.help':
    'Esta revisión es para la relación laboral común del Estatuto de los Trabajadores. Con estas respuestas sabrás si la tuya entra.',
  'employment.relation.kind': '¿Qué relación tienes con la empresa?',
  'employment.relationship.common': 'Trabajo por cuenta ajena',
  'employment.relationship.common_hint':
    'La relación de casi todo el mundo: trabajas para una empresa a cambio de un salario.',
  'employment.relationship.household': 'Empleo del hogar',
  'employment.relationship.household_hint': 'Trabajas en una casa particular.',
  'employment.relationship.senior_management': 'Alta dirección',
  'employment.relationship.senior_management_hint':
    'Diriges la empresa con poderes propios de su titular.',
  'employment.relationship.sport': 'Deporte profesional',
  'employment.relationship.sport_hint': 'Eres deportista profesional.',
  'employment.relationship.artist': 'Artes escénicas',
  'employment.relationship.artist_hint': 'Trabajas en espectáculos o en la producción artística.',
  'employment.relationship.law_firm': 'Abogacía en un despacho',
  'employment.relationship.law_firm_hint': 'Ejerces la abogacía en un despacho ajeno.',
  'employment.relationship.medical_resident': 'Residencia sanitaria',
  'employment.relationship.medical_resident_hint': 'Haces la residencia (MIR, EIR, FIR…).',
  'employment.relationship.special_employment_centre': 'Centro especial de empleo',
  'employment.relationship.special_employment_centre_hint':
    'Trabajas en un centro especial de empleo con una discapacidad reconocida.',
  'employment.relationship.public_servant': 'Personal funcionario',
  'employment.relationship.public_servant_hint': 'Eres funcionario o funcionaria.',
  'employment.relationship.other_special': 'Otra relación especial',
  'employment.relationship.other_special_hint':
    'Por ejemplo, estibadores, penados en instituciones penitenciarias o representantes de comercio.',
  'employment.hiring.question': 'Cómo te contrataron',
  'employment.relation.agency':
    '¿Te contrató una empresa de trabajo temporal para trabajar en otra?',
  'employment.relation.agency_hint': 'Una ETT que te pone a disposición de una empresa usuaria.',
  'employment.relation.relief': '¿Es un contrato de relevo?',
  'employment.relation.relief_hint':
    'El que se hace para sustituir a quien se jubila de forma parcial.',
  'employment.relation.minor': '¿Tienes menos de 18 años?',
  'employment.written.question': 'Tu edad y tu contrato',
  'employment.relation.written': '¿Tienes el contrato por escrito?',
  'employment.relation.written_hint': 'Un documento con tu nombre y el de la empresa.',
  'employment.dates.question': 'Fechas del contrato',
  'employment.relation.start': 'Fecha de inicio',
  'employment.relation.start_hint': 'El día en que empezaste o empiezas a trabajar.',
  'employment.relation.end': 'Fecha de fin',
  'employment.relation.end_hint': 'Si el contrato es temporal y la dice. Si no, déjalo en blanco.',
  'employment.relation.signed': 'Fecha del contrato',
  'employment.relation.signed_hint':
    'El día en que se firmó el contrato, si lo sabes. Si no, déjalo en blanco.',

  'employment.modality.question': 'Tu tipo de contrato',
  'employment.modality.help':
    'Lo dice el título del contrato o su primera cláusula. Si en tus nóminas sale una clave (100, 402, 410…), también ayuda a reconocerlo.',
  'employment.modality.kind': '¿Qué tipo de contrato es?',
  'employment.modality.permanent_hint': 'Sin fecha de fin. Clave 100 o 200.',
  'employment.modality.discontinuous_hint':
    'Indefinido, pero solo trabajas en temporadas o periodos. Clave 300.',
  'employment.modality.production_hint':
    'Temporal por un aumento de trabajo que no se puede atender con la plantilla. Clave 402 o 502.',
  'employment.modality.production_occasional_hint':
    'Temporal por situaciones ocasionales y previsibles de corta duración, como campañas.',
  'employment.modality.replacement_hint':
    'Temporal para sustituir a alguien con derecho a volver a su puesto. Clave 410 o 510.',
  'employment.modality.replacement_selection_hint':
    'Temporal para cubrir un puesto mientras dura un proceso de selección.',
  'employment.modality.training_alternance_hint':
    'Trabajo y estudios a la vez, con un plan formativo. Clave 421.',
  'employment.modality.training_practice_hint':
    'Primer trabajo tras terminar los estudios, para practicar lo aprendido. Clave 420.',
  'employment.modality.work_or_service_hint':
    'Un nombre de antes de 2022. Si tu contrato lo usa, márcalo aunque sea reciente.',
  'employment.modality.eventual_hint':
    'Otro nombre de antes de 2022 para el contrato por circunstancias de la producción.',
  'employment.modality.interim_hint':
    'Otro nombre de antes de 2022 para el contrato de sustitución.',
  'employment.modality.unknown_hint': 'Si no lo tienes claro, márcalo y lo dirá el resultado.',
  'employment.extensions.question': 'Las prórrogas',
  'employment.modality.extensions': 'Número de prórrogas',
  'employment.modality.extensions_hint': 'Las veces que se ha alargado. Si ninguna, 0.',
  'employment.cause.question': 'La causa del contrato',
  'employment.modality.cause': '¿El contrato explica la causa de que sea temporal?',
  'employment.modality.cause_hint':
    'Qué ha pasado en la empresa para necesitar el contrato: un pedido, una campaña…',
  'employment.modality.circumstances':
    '¿Y explica las circunstancias concretas y su relación con la duración?',
  'employment.replacement.question': 'La sustitución',
  'employment.modality.replaced_named':
    '¿El contrato dice el nombre de la persona a la que sustituyes?',
  'employment.modality.replacement_cause': '¿Y la causa de la sustitución?',
  'employment.discontinuous.question': 'Fijo discontinuo',
  'employment.modality.discontinuous_help': 'Pueden estar de forma estimada.',
  'employment.modality.activity_period': '¿El contrato dice el periodo de actividad?',
  'employment.modality.discontinuous_hours': '¿Dice la jornada?',
  'employment.modality.distribution': '¿Dice cómo se reparte el horario?',
  'employment.training.question': 'Tu contrato formativo',
  'employment.training.more': 'Más sobre la formación',
  'employment.modality.plan': '¿El contrato lleva tu plan formativo individual?',
  'employment.modality.studies_end': 'Fecha en que acabaste los estudios',
  'employment.modality.studies_end_hint': 'Los que dan acceso a este contrato.',
  'employment.modality.disability': '¿Tienes una discapacidad reconocida?',
  'employment.modality.disability_hint': 'Cambia el plazo desde que acabaste los estudios.',
  'employment.modality.effective_1': 'Trabajo efectivo el primer año, en %',
  'employment.modality.effective_hint':
    'La parte de la jornada que trabajas, sin la formación. Si no lo sabes, déjalo en blanco.',
  'employment.modality.effective_2': 'Trabajo efectivo el segundo año, en %',

  'employment.history.question': 'Tus contratos anteriores',
  'employment.history.help':
    'Opcional. Con tu vida laboral se puede comprobar si los contratos temporales seguidos pasan del límite de 18 meses en 24. Cuenta también el actual si sale en ella.',
  'employment.history.ask': '¿Quieres meter contratos de tu vida laboral?',
  'employment.history.yes': 'Sí, añadirlos',
  'employment.history.add': 'Añadir contrato',
  'employment.history.from': 'Desde',
  'employment.history.to': 'Hasta',
  'employment.history.employer': 'Empresa',
  'employment.history.kind': 'Tipo de contrato',
  'employment.history.incomplete': 'Faltan contratos más antiguos en esta lista',
  'employment.history.incomplete_hint':
    'Márcalo si tu vida laboral tiene contratos anteriores que no has metido aquí: entonces no se puede confirmar que estés dentro del límite.',
  'employment.employer.same': 'La misma empresa',
  'employment.employer.same_group': 'Otra empresa del mismo grupo',
  'employment.employer.same_via_agency': 'La misma empresa, a través de una ETT',
  'employment.employer.other': 'Otra empresa',
  'employment.period_kind.production': 'Por circunstancias de la producción',
  'employment.period_kind.replacement': 'De sustitución',
  'employment.period_kind.training': 'Formativo',
  'employment.period_kind.permanent': 'Indefinido',
  'employment.period_kind.unknown': 'No lo sé',

  'employment.salary.question': 'Tu salario',
  'employment.salary.help':
    'Lo que dice el contrato, en bruto. Se compara con el SMI del año en que se firmó o empezó, el más tardío; para los años siguientes hacen falta tus nóminas, porque te lo pueden haber subido. Si no tienes un dato opcional, déjalo en blanco.',
  'employment.salary.amount': 'Salario bruto',
  'employment.salary.amount_hint': 'En euros, antes de impuestos y cotizaciones.',
  'employment.period.question': 'El periodo del salario',
  'employment.salary.period': '¿Por qué periodo es esa cifra?',
  'employment.period.year': 'Al año',
  'employment.period.month': 'Al mes',
  'employment.period.day': 'Al día',
  'employment.period.hour': 'A la hora',
  'employment.extras.question': 'Tus pagas extra',
  'employment.salary.extra_pays': 'Pagas extra al año',
  'employment.salary.extra_pays_hint':
    'Lo normal son 2, en verano y en Navidad. Cuéntalas también si van prorrateadas en la nómina: lo dirás en la pregunta siguiente. Si no hay ninguna, 0.',
  'employment.salary.prorated': '¿Las pagas extra van prorrateadas en cada nómina?',
  'employment.salary.prorated_hint': 'Repartidas en las 12 nóminas en vez de cobrarse aparte.',
  'employment.parts.question': 'Las partes del salario',
  'employment.salary.in_kind': 'Salario en especie',
  'employment.salary.in_kind_hint':
    'Vivienda, comida, coche… en euros y por el mismo periodo que el salario. Opcional.',
  'employment.salary.breakdown': '¿El contrato desglosa el salario?',
  'employment.salary.breakdown_hint':
    'Salario base y complementos por separado, en el mismo periodo que el total.',
  'employment.salary.breakdown_yes': 'Sí, añadir las partes',
  'employment.salary.parts_add': 'Añadir parte',
  'employment.salary.part_kind': 'Concepto',
  'employment.salary.part_amount': 'Importe',
  'employment.part.base': 'Salario base',
  'employment.part.fixed_complement': 'Complemento fijo',
  'employment.part.variable': 'Complemento variable',
  'employment.part.unknown': 'No sé de qué tipo',
  'employment.hours.question': 'Horas del contrato',
  'employment.salary.weekly_hours': 'Horas a la semana',
  'employment.salary.weekly_hours_hint': 'Las que fija el contrato.',
  'employment.salary.annual_hours': 'Horas al año',
  'employment.salary.annual_hours_hint': 'Si el contrato las da al año en vez de a la semana.',
  'employment.agreement.title': 'Tu convenio',
  'employment.agreement.help':
    'Esta revisión no tiene las tablas de los convenios. Si sabes estos datos, se comparan «según tu dato».',
  'employment.agreement.figures': 'Cifras de tu convenio',
  'employment.agreement.terms': 'Prueba y vacaciones de tu convenio',
  'employment.agreement.named': '¿El contrato nombra tu convenio colectivo?',
  'employment.agreement.full_time': 'Jornada completa de tu convenio, horas a la semana',
  'employment.agreement.full_time_hint': 'Si no la sabes, se toma la legal de 40 horas.',
  'employment.agreement.category_salary': 'Salario de tu categoría en el convenio, al año',
  'employment.agreement.annual_hours': 'Jornada anual de tu convenio, en horas',
  'employment.agreement.your_figure': 'Opcional: se usa como dato tuyo.',

  'employment.payslips.question': 'Tus nóminas',
  'employment.payslips.help':
    'Opcional. Cada nómina de un mes completo y sin incidencias se compara con el SMI de ese mes.',
  'employment.payslips.ask': '¿Quieres meter nóminas?',
  'employment.payslips.yes': 'Sí, añadirlas',
  'employment.payslips.add': 'Añadir nómina',
  'employment.payslips.month': 'Mes',
  'employment.payslips.month_hint': 'Como 2026-03.',
  'employment.payslips.salary': 'Devengos salariales en dinero',
  'employment.payslips.salary_hint':
    'Salario base y complementos, sin horas extra, dietas ni la prorrata de pagas.',
  'employment.payslips.prorated': 'Prorrata de pagas extra',
  'employment.payslips.in_kind': 'Salario en especie',
  'employment.payslips.whole_month': '¿Trabajaste el mes completo?',
  'employment.payslips.incidents': '¿Tiene incidencias (baja, ausencias)?',

  'employment.time.question': 'Tu jornada',
  'employment.time.schedule': '¿Quieres meter tu horario semanal?',
  'employment.time.schedule_hint':
    'Con él se comprueban las horas al día, los descansos y las pausas.',
  'employment.time.schedule_yes': 'Sí, añadir el horario',
  'employment.time.slots_hint': 'Un tramo por fila: si partes la jornada, dos tramos ese día.',
  'employment.time.slot_add': 'Añadir tramo',
  'employment.time.day': 'Día',
  'employment.time.from': 'Desde',
  'employment.time.to': 'Hasta',
  'employment.time.shifts': '¿Trabajas a turnos?',
  'employment.night.question': 'Noche y jornada irregular',
  'employment.time.night': '¿Trabajas de noche?',
  'employment.time.night_hint': 'Al menos 3 horas de tu jornada entre las 22:00 y las 6:00.',
  'employment.time.irregular': '¿El contrato reparte la jornada de forma irregular en el año?',
  'employment.time.irregular_hint': 'Semanas con más horas y otras con menos.',
  'employment.overtime.question': 'Horas extra',
  'employment.overtime.agreed': 'Tus horas extra',
  'employment.time.overtime': '¿El contrato te obliga a hacer horas extra?',
  'employment.time.overtime_hint': 'Una cláusula que las hace obligatorias, no las voluntarias.',
  'employment.time.overtime_yes': 'Sí',
  'employment.time.overtime_kind': '¿Cuántas?',
  'employment.time.overtime_hours_choice': 'Un número de horas al año',
  'employment.time.overtime_as_needed': 'Las que hagan falta',
  'employment.time.overtime_hours': 'Horas extra al año',
  'employment.time.overtime_paid': '¿Se pagan en dinero?',
  'employment.time.overtime_paid_hint': 'En vez de compensarse con descanso.',
  'employment.part_time.question': 'Teletrabajo y tiempo parcial',
  'employment.part_time.hours': 'Tu tiempo parcial',
  'employment.time.part_time': '¿Es un contrato a tiempo parcial?',
  'employment.time.hours_stated': '¿El contrato dice cuántas horas trabajas?',
  'employment.time.distribution_stated': '¿Dice cómo se reparten?',
  'employment.time.complementary': '¿Tiene un pacto de horas complementarias?',
  'employment.time.complementary_hint':
    'Horas además de las del contrato que la empresa puede pedirte.',
  'employment.complementary.question': 'Horas complementarias',
  'employment.time.complementary_percent': 'Horas complementarias, en % de las ordinarias',
  'employment.time.complementary_notice': 'Días de preaviso',
  'employment.time.voluntary_percent': 'Horas complementarias voluntarias, en %',
  'employment.time.voluntary_hint': 'Si el contrato las ofrece. Si no, déjalo en blanco.',
  'employment.time.remote': 'Teletrabajo, en % de tu jornada',
  'employment.time.remote_hint': 'Si no teletrabajas, 0. Opcional.',
  'employment.time.real_hours': 'Horas que trabajas de verdad a la semana',
  'employment.time.real_hours_hint': 'Opcional: solo para comparar con el salario.',

  'employment.trial.question': 'Tu periodo de prueba',
  'employment.trial.ask': '¿El contrato tiene periodo de prueba?',
  'employment.trial.length': 'Duración de la prueba',
  'employment.trial.before': 'Más sobre la prueba',
  'employment.trial.amount': 'Duración',
  'employment.trial.unit': 'En',
  'employment.unit.days': 'Días',
  'employment.unit.weeks': 'Semanas',
  'employment.unit.months': 'Meses',
  'employment.trial.technical': '¿Eres técnico titulado?',
  'employment.trial.technical_hint':
    'Con un título universitario o de formación profesional superior, y trabajas en funciones de ese título.',
  'employment.trial.small_company': '¿Tu empresa tiene menos de 25 personas en plantilla?',
  'employment.trial.same_duties':
    '¿Antes de este contrato ya habías hecho las mismas funciones en la misma empresa?',
  'employment.trial.same_duties_hint':
    'Con cualquier contrato anterior, también uno temporal. Si es así, este contrato no puede tener periodo de prueba (art. 14.1).',
  'employment.trial.after_training': '¿Vienes de un contrato formativo en esta empresa?',
  'employment.trial.agreement': 'Periodo de prueba máximo de tu convenio, en meses',

  'employment.holidays.question': 'Tus vacaciones',
  'employment.holidays.ask': '¿El contrato dice cuántos días de vacaciones tienes?',
  'employment.holidays.days': 'Días de vacaciones al año',
  'employment.holidays.unit': '¿Qué días son?',
  'employment.holidays.calendar': 'Naturales',
  'employment.holidays.working': 'Laborables',
  'employment.holidays.per_week': 'Días de trabajo a la semana',
  'employment.holidays.per_week_hint': 'Como 5, de lunes a viernes.',
  'employment.holidays.more': 'Cómo se cuentan y se pagan',
  'employment.holidays.in_salary': '¿Dice que las vacaciones van incluidas en el salario?',
  'employment.holidays.in_salary_hint': 'Pagadas en dinero en vez de disfrutadas.',
  'employment.holidays.agreement': 'Días de vacaciones de tu convenio',

  'employment.clauses.question': 'Cláusulas',
  'employment.clauses.help':
    'Opcional. Elige qué tipo de cláusula es y responde lo que se pregunta: se revisa por sus datos, no por su redacción.',
  'employment.clauses.ask': '¿Quieres revisar alguna cláusula?',
  'employment.clauses.yes': 'Sí, añadirlas',
  'employment.clauses.add': 'Añadir cláusula',
  'employment.clauses.label': 'Tipo de cláusula',
  'employment.clauses.months': 'Duración, en meses',
  'employment.clauses.months_hint': 'Si no la dice, déjalo en blanco.',
  'employment.clauses.compensation': '¿Prevé una compensación económica?',
  'employment.clauses.training': '¿Menciona una formación pagada por la empresa?',
  'employment.clauses.waived': '¿A qué renuncias?',
  'employment.waived.holidays': 'A vacaciones',
  'employment.waived.salary': 'A parte del salario',
  'employment.waived.severance': 'A la indemnización',
  'employment.waived.other': 'A otra cosa',
  'employment.clauses.costs': '¿Pone a tu cargo los gastos del teletrabajo?',
  'employment.clauses.text': 'Lo que dice la cláusula',
  'employment.clauses.text_hint': 'Opcional: se muestra en el resultado tal como lo escribas.',

  'employment.info.help':
    'Desde el 5 de octubre de 2026 la empresa tiene que darte esta información por escrito. Marca si está en el contrato o en otro documento.',
  'employment.info.title.informacion': 'Lo que el contrato tiene que decir',
  'employment.info.title.informacion-puesto': 'La empresa y el puesto',
  'employment.info.title.informacion-salario': 'Salario y jornada',
  'employment.info.title.informacion-duracion': 'Inicio, fin y cambios',
  'employment.info.title.informacion-igualdad': 'Igualdad y convenio',
  'employment.info.title.informacion-otros': 'Otros puntos',
  'employment.info.present': 'Está',
  'employment.info.by_reference': 'Remite al convenio o a la ley',
  'employment.info.absent': 'No está',

  'employment.offer.question': 'La oferta de empleo',
  'employment.offer.help':
    'Opcional. Se pone al lado del contrato, sin decir cuál vale: la ley no fija qué valor tiene una oferta.',
  'employment.offer.ask': '¿Quieres comparar la oferta con el contrato?',
  'employment.offer.yes': 'Sí, añadir la oferta',
  'employment.offer.salary_question': 'El salario de la oferta',
  'employment.offer.contract_question': 'El contrato de la oferta',
  'employment.offer.gross': 'Salario al año de la oferta',
  'employment.offer.gross_hint': 'Si no lo decía, déjalo en blanco.',
  'employment.offer.hours': 'Horas a la semana de la oferta',
  'employment.offer.net': '¿La cifra de la oferta era neta?',
  'employment.offer.modality': 'Tipo de contrato de la oferta',
  'employment.offer.remote': 'Teletrabajo de la oferta',
  'employment.offer.not_said': 'No lo decía',

  'employment.result.title': 'Resultado',
  'employment.result.out_of_scope': 'Fuera de esta revisión',
  'employment.result.household_link':
    'El trabajo en una casa tiene su propia revisión: empleo de hogar',
  'employment.result.summary': 'Resumen',
  'employment.result.information': 'Para que lo sepas',
  'employment.result.unchecked': 'Lo que esta revisión no mira',
  'employment.result.rules': 'Normas',
  'employment.result.how': 'Cómo se calcula',
  'employment.result.sources': 'Fuentes',
  'employment.result.duty_list': 'La lista completa',
  'employment.result.offer_detail': 'Lado a lado',
  'employment.result.restart': 'Empezar de nuevo',

  'law.quote.source': 'Fuente: {cita}',
  'law.quote.case_law': 'Criterio del {tribunal}: {cita}',

  'client.employment.about': 'unos {importe}',
  'client.employment.and': '{a} y {b}',
  'client.employment.unit.day_one': '{n} día',
  'client.employment.unit.day_many': '{n} días',
  'client.employment.unit.week_one': '{n} semana',
  'client.employment.unit.week_many': '{n} semanas',
  'client.employment.unit.month_one': '{n} mes',
  'client.employment.unit.month_many': '{n} meses',
  'client.employment.unit.contract_one': '{n} contrato',
  'client.employment.unit.contract_many': '{n} contratos',
  'client.employment.unit.extension_one': '{n} prórroga',
  'client.employment.unit.extension_many': '{n} prórrogas',
  'client.employment.unit.extra_pay_one': '{n} paga extra',
  'client.employment.unit.extra_pay_many': '{n} pagas extra',
  'client.employment.weekday.1': 'lunes',
  'client.employment.weekday.2': 'martes',
  'client.employment.weekday.3': 'miércoles',
  'client.employment.weekday.4': 'jueves',
  'client.employment.weekday.5': 'viernes',
  'client.employment.weekday.6': 'sábado',
  'client.employment.weekday.7': 'domingo',

  'client.employment.modality.permanent': 'Indefinido',
  'client.employment.modality.discontinuous': 'Fijo discontinuo',
  'client.employment.modality.production': 'Por circunstancias de la producción',
  'client.employment.modality.production_occasional': 'Por situaciones ocasionales y previsibles',
  'client.employment.modality.replacement': 'De sustitución',
  'client.employment.modality.replacement_selection':
    'Para cubrir un puesto durante un proceso de selección',
  'client.employment.modality.training_alternance': 'Formativo en alternancia',
  'client.employment.modality.training_practice': 'Formativo para la práctica profesional',
  'client.employment.modality.work_or_service': 'De obra o servicio',
  'client.employment.modality.eventual': 'Eventual por circunstancias de la producción',
  'client.employment.modality.interim': 'De interinidad',
  'client.employment.modality.unknown': 'No lo sé',
  'client.employment.remote.none': 'sin teletrabajo',
  'client.employment.remote.hybrid': 'en parte',
  'client.employment.remote.full': 'todo en teletrabajo',
  'client.employment.clause.non_compete': 'No competencia',
  'client.employment.clause.retention': 'Permanencia',
  'client.employment.clause.exclusivity': 'Exclusividad',
  'client.employment.clause.waiver': 'Renuncia a un derecho',
  'client.employment.clause.mandatory_overtime': 'Horas extra obligatorias',
  'client.employment.clause.overtime_included': 'Horas extra incluidas en el salario',
  'client.employment.clause.remote_work_costs': 'Gastos del teletrabajo',
  'client.employment.clause.other': 'Otra cláusula',
  'client.employment.info.a': 'Quiénes son las partes',
  'client.employment.info.b': 'Fecha de inicio y, si es temporal, de fin o duración',
  'client.employment.info.c': 'Domicilio de la empresa y centro de trabajo',
  'client.employment.info.d': 'Tus funciones y, si es temporal, su causa',
  'client.employment.info.e': 'Categoría o grupo profesional y descripción del puesto',
  'client.employment.info.f': 'Salario base, cada complemento, cuándo y cómo se paga',
  'client.employment.info.g': 'Jornada, horario, turnos, horas extra y vacaciones',
  'client.employment.info.h': 'Periodo de prueba y su duración',
  'client.employment.info.i': 'Formación',
  'client.employment.info.j': 'Empresa de trabajo temporal y empresa usuaria',
  'client.employment.info.k': 'Sistemas algorítmicos que deciden sobre tu trabajo',
  'client.employment.info.l': 'Plan de igualdad y protocolo contra el acoso',
  'client.employment.info.m': 'Medidas para la igualdad de las personas LGTBI',
  'client.employment.info.n': 'Cómo termina el contrato y sus preavisos',
  'client.employment.info.o': 'Convenio colectivo, con su código y su fecha de publicación',
  'client.employment.info.p': 'Mutua, mejoras voluntarias y planes de pensiones',
  'client.employment.info.q': 'Cuándo se puede modificar el contrato',

  'client.employment.rows.history': 'Contrato {n}',
  'client.employment.rows.history_remove': 'Quitar el contrato {n}',
  'client.employment.rows.parts': 'Parte {n}',
  'client.employment.rows.parts_remove': 'Quitar la parte {n}',
  'client.employment.rows.payslips': 'Nómina {n}',
  'client.employment.rows.payslips_remove': 'Quitar la nómina {n}',
  'client.employment.rows.schedule': 'Tramo {n}',
  'client.employment.rows.schedule_remove': 'Quitar el tramo {n}',
  'client.employment.rows.clauses': 'Cláusula {n}',
  'client.employment.rows.clauses_remove': 'Quitar la cláusula {n}',
  'client.employment.rows.remove': 'Quitar',

  'client.employment.error.missing_value': 'Falta este dato',
  'client.employment.error.missing_choice': 'Elige una respuesta',
  'client.employment.error.invalid_amount': 'No se entiende la cifra: escríbela como 1.234,56',
  'client.employment.error.invalid_number': 'Escribe un número entero',
  'client.employment.error.invalid_date': 'La fecha no es válida',
  'client.employment.error.too_far_ahead': 'La fecha es más de un año posterior a hoy',
  'client.employment.error.before_start': 'Es anterior a la fecha de inicio',
  'client.employment.error.too_late_after_start': 'Es más de un año posterior a la fecha de inicio',
  'client.employment.error.amount_range': 'Escribe una cifra mayor que cero y de hasta un millón',
  'client.employment.error.hours_range': 'El número de horas no es válido',
  'client.employment.error.percent_range': 'Escribe un porcentaje entre 0 y 100',
  'client.employment.error.payments_range': 'El número de pagas no es válido',
  'client.employment.error.count_range': 'El número no es válido',
  'client.employment.error.invalid_month': 'Escribe el mes como 2026-03',
  'client.employment.error.invalid_time': 'La hora no es válida',
  'client.employment.error.empty_slot': 'El tramo empieza y acaba a la misma hora',

  'client.employment.result.lead': 'Cada punto, con lo que dice la ley y la norma en que se apoya.',
  'client.employment.result.lead_locked': 'Cada punto con su resultado y la norma en que se apoya.',
  'client.employment.result.lead_unnamed':
    'Cuántos puntos no cumplen. Cuáles son, con su cálculo y la norma en que se apoya, va con el pase.',
  'client.employment.result.lead_out_of_scope':
    'Con lo que has contestado, esta revisión no calcula nada.',
  'client.employment.partial.notice':
    'Revisión parcial: tu contrato empezó o se hizo antes del 30 de marzo de 2022. Se revisan el salario, el periodo de prueba, la jornada, las vacaciones y las cláusulas; la temporalidad se rige por la norma anterior y esta versión no la revisa.',
  'client.employment.out_of_scope.status': 'Esta revisión no cubre tu tipo de contrato',
  'client.employment.out_of_scope.special_relationship':
    'Es una relación laboral especial, con sus propias normas, que esta versión no revisa.',
  'client.employment.out_of_scope.public_servant':
    'El personal funcionario tiene su propio régimen, fuera del Estatuto de los Trabajadores.',
  'client.employment.out_of_scope.temp_agency':
    'Un contrato con una empresa de trabajo temporal para trabajar en otra tiene reglas propias que esta versión no revisa.',
  'client.employment.out_of_scope.relief':
    'Un contrato de relevo tiene reglas propias que esta versión no revisa.',
  'client.employment.out_of_scope.minor':
    'Con menos de 18 años hay reglas propias de jornada y descanso. Esta versión no las calcula: abajo las tienes como información.',

  'client.employment.headline.found': 'Hay puntos que no cumplen lo que marca la ley.',
  'client.employment.count_one': 'Es un punto.',
  'client.employment.count_many': 'Son {n} puntos.',
  'client.employment.headline.to_review':
    'Hay puntos que revisar o que dependen de tu convenio o de tus respuestas.',
  'client.employment.headline.nothing_found':
    'Con los datos que has metido, nada queda por debajo de lo que garantiza la ley ni por encima de sus límites.',
  'client.employment.headline.nothing_entered':
    'No has metido datos que se puedan comparar con la ley.',
  'client.employment.warning.breakdown_short_of_total':
    'El desglose suma menos que el salario: como el contrato lo fija en una cantidad, la parte que falta se cuenta como un complemento fijo.',

  'client.employment.status.below_minimum': 'Por debajo del mínimo legal',
  'client.employment.status.below_minimum_year': 'Por debajo del SMI: {importe} al año',
  'client.employment.status.below_minimum_day': 'Por debajo del SMI: {importe} por jornada',
  'client.employment.status.below_minimum_payslips': 'Por debajo del SMI: {importe} en tus nóminas',
  'client.employment.status.below_minimum_total': 'Por debajo del mínimo legal: {importe}',
  'client.employment.status.below_minimum_year_up_to':
    'Por debajo del SMI: {importe} al año, y hasta {maximo} según tu respuesta',
  'client.employment.status.below_minimum_day_up_to':
    'Por debajo del SMI: {importe} por jornada, y hasta {maximo} según tu respuesta',
  'client.employment.status.below_minimum_payslips_up_to':
    'Por debajo del SMI: {importe} en tus nóminas, y hasta {maximo} según tu respuesta',
  'client.employment.status.below_minimum_total_up_to':
    'Por debajo del mínimo legal: {importe}, y hasta {maximo} según tu respuesta',
  'client.employment.letter.pay.lowest':
    'Estas cifras son las más bajas de las cuentas posibles con lo que sé de mi salario.',
  'client.employment.status.over_legal_limit': 'Por encima del límite legal',
  'client.employment.status.clause_void': 'Esta cláusula no vale',
  'client.employment.status.becomes_permanent': 'La ley prevé la condición de fija',
  'client.employment.status.missing_requirement': 'Falta lo que exige la ley',
  'client.employment.status.within_limit': 'Dentro del límite',
  'client.employment.status.depends_on_agreement': 'Depende de tu convenio',
  'client.employment.status.review_it': 'Para revisar',
  'client.employment.status.not_applicable_to_date': 'No aplica a tu fecha',
  'client.employment.status.not_entered': 'No lo has metido',
  'client.employment.status.not_reviewed_in_this_version': 'No se revisa en esta versión',
  'client.employment.status.not_published': 'SMI aún no publicado',
  'client.employment.status.depends': 'Depende',
  'client.employment.reading_status.below_minimum': 'por debajo del mínimo legal',
  'client.employment.reading_status.below_minimum_year': 'por debajo del SMI en {importe} al año',
  'client.employment.reading_status.below_minimum_day':
    'por debajo del SMI en {importe} por jornada',
  'client.employment.reading_status.below_minimum_payslips':
    'por debajo del SMI en {importe} en tus nóminas',
  'client.employment.reading_status.below_minimum_total':
    'por debajo del mínimo legal en {importe}',
  'client.employment.reading_status.over_legal_limit': 'por encima del límite legal',
  'client.employment.reading_status.clause_void': 'esta cláusula no vale',
  'client.employment.reading_status.becomes_permanent': 'la ley prevé la condición de fija',
  'client.employment.reading_status.missing_requirement': 'falta lo que exige la ley',
  'client.employment.reading_status.within_limit': 'dentro del límite',
  'client.employment.reading_status.depends_on_agreement': 'depende de tu convenio',
  'client.employment.reading_status.review_it': 'para revisar',
  'client.employment.reading_status.not_applicable_to_date': 'no aplica a tu fecha',
  'client.employment.reading_status.not_entered': 'sin dato',
  'client.employment.reading_status.not_reviewed_in_this_version': 'no se revisa en esta versión',
  'client.employment.reading_status.not_published': 'SMI aún no publicado',
  'client.employment.reading_line': '{cuando}: {resultado}',
  'client.employment.question.technical': 'Depende de si eres técnico titulado:',
  'client.employment.question.small_company':
    'Depende de si tu empresa tiene menos de 25 personas en plantilla:',
  'client.employment.question.chaining_cutoff':
    'Depende de qué contrato anterior a la reforma de 2022 cuenta:',
  'client.employment.question.chaining_group':
    'Depende de si cuentan los contratos con otras empresas del grupo o por ETT:',
  'client.employment.question.chaining_overlap':
    'Depende de si los contratos que se solapan son uno solo:',
  'client.employment.question.complement_kind':
    'Depende de si los complementos cuentan para el SMI:',
  'client.employment.question.paid_hours':
    'Depende de si las horas al año incluyen el descanso pagado:',
  'client.employment.question.technical_post': 'Depende de si tu puesto es técnico (art. 21.2):',
  'client.employment.question.technical_and_staff':
    'Depende de si eres técnico titulado y del tamaño de tu empresa:',
  'client.employment.reading.technical': 'Si eres técnico titulado',
  'client.employment.reading.not_technical': 'Si no lo eres',
  'client.employment.reading.technical_post': 'Si tu puesto es técnico',
  'client.employment.reading.not_technical_post': 'Si no lo es',
  'client.employment.reading.under_25_staff': 'Con menos de 25 personas',
  'client.employment.reading.from_25_staff': 'Con 25 personas o más',
  'client.employment.reading.cutoff_2021_12_31': 'Si cuenta el vigente el 31-12-2021',
  'client.employment.reading.cutoff_2022_03_30': 'Si cuenta el vigente el 30-03-2022',
  'client.employment.reading.group_counted': 'Si cuentan',
  'client.employment.reading.group_not_counted': 'Si no cuentan',
  'client.employment.reading.overlap_same_contract': 'Si son un solo contrato',
  'client.employment.reading.overlap_separate_contracts': 'Si son contratos distintos',
  'client.employment.reading.complement_fixed': 'Si cuentan todos los complementos',
  'client.employment.reading.complement_variable':
    'Si solo cuentan el salario base y los complementos fijos',
  'client.employment.reading.effective_hours': 'Si son horas de trabajo efectivo',
  'client.employment.reading.with_paid_rest': 'Si incluyen el descanso pagado',
  'client.employment.reading.not_technical_under_25_staff':
    'Si no lo eres y tu empresa tiene menos de 25 personas',
  'client.employment.reading.not_technical_from_25_staff':
    'Si no lo eres y tu empresa tiene 25 o más',
  'client.employment.since_year':
    'Desde {anio}, {importe} en total. Las cantidades se pueden pedir durante un año desde que se debieron pagar (art. 59.2): lo explica «Plazos», más abajo.',
  'client.employment.note.your_answer': 'Según lo que has contestado.',
  'client.employment.note.agreement': 'Tu convenio puede fijar otro límite.',
  'client.employment.permanent.15_4':
    'El artículo 15.4 del Estatuto de los Trabajadores dice que, en un caso como el tuyo, la persona adquiere la condición de fija:',
  'client.employment.permanent.15_5':
    'El artículo 15.5 del Estatuto de los Trabajadores dice que, en un caso como el tuyo, la persona adquiere la condición de fija:',
  'client.employment.literal.intro': 'Lo que dice la norma ({cita}):',
  'client.employment.literal.link': 'Texto en el BOE: {cita}',
  'client.employment.clause_not_assessed':
    'Sin veredicto: esta revisión no valora esta cláusula por su redacción.',
  'client.employment.clause_checked_in': 'Se revisa con tu jornada, en las horas extra.',
  'client.employment.norm.in_force': 'en vigor',
  'client.employment.norm.pending_validation': 'pendiente de convalidación',
  'client.employment.norm.repealed': 'derogada el {fecha}',
  'client.employment.source.since': 'con efectos desde el {desde}',
  'client.employment.source.between': 'con efectos del {desde} al {hasta}',

  'client.employment.duty.title': 'Información obligatoria por escrito',
  'client.employment.duty.short_relation':
    'No aplica: tu contrato dura cuatro semanas o menos y terminó antes del 19 de noviembre de 2026.',
  'client.employment.duty.ended_before_decree':
    'No aplica: tu contrato terminó antes del 5 de octubre de 2026.',
  'client.employment.duty.missing_one': 'Falta {n} punto de los que pide la ley',
  'client.employment.duty.missing_many': 'Faltan {n} puntos de los que pide la ley',
  'client.employment.duty.review_one': '{n} punto para revisar',
  'client.employment.duty.review_many': '{n} puntos para revisar',
  'client.employment.duty.complete': 'Están todos los puntos que pide la ley',
  'client.employment.duty.before_start':
    'Tu contrato empezó desde el 5 de octubre de 2026: la empresa tenía que darte esta información por escrito antes de empezar.',
  'client.employment.duty.on_request':
    'Tu contrato ya estaba en marcha el 5 de octubre de 2026: puedes pedir esta información por escrito y la empresa tiene 30 días hábiles.',
  'client.employment.duty.short_on_request':
    'Tu contrato dura cuatro semanas o menos y ya estaba en marcha el 19 de noviembre de 2026: puedes pedir esta información por escrito y la empresa tiene 10 días hábiles.',
  'client.employment.duty.temp_agency_only': 'Solo para contratos por ETT',
  'client.employment.duty.no_trial': 'Solo si hay periodo de prueba',

  'client.employment.offer.title': 'La oferta frente al contrato',
  'client.employment.offer.none': 'Sin diferencias en lo que se puede comparar',
  'client.employment.offer.count_one': 'Difieren en {n} punto',
  'client.employment.offer.count_many': 'Difieren en {n} puntos',
  'client.employment.offer.no_verdict':
    'Solo se ponen lado a lado: esta revisión no dice cuál de los dos vale.',
  'client.employment.offer.difference.gross_annual':
    'Salario bruto al año: la oferta decía {oferta}; el contrato dice {contrato}.',
  'client.employment.offer.difference.weekly_hours':
    'Horas a la semana: la oferta decía {oferta}; el contrato dice {contrato}.',
  'client.employment.offer.difference.modality':
    'Tipo de contrato: la oferta decía {oferta}; el contrato dice {contrato}.',
  'client.employment.offer.difference.remote':
    'Teletrabajo: la oferta decía {oferta}; el contrato dice {contrato}.',
  'client.employment.offer.field.gross_annual': 'el salario',
  'client.employment.offer.field.weekly_hours': 'las horas',
  'client.employment.offer.field.modality': 'el tipo de contrato',
  'client.employment.offer.field.remote': 'el teletrabajo',
  'client.employment.offer.not_compared.net_against_gross':
    'No se compara {dato}: la oferta da una cifra neta y el contrato, bruta.',
  'client.employment.offer.not_compared.not_known':
    'No se compara {dato}: falta en la oferta o en el contrato.',

  'client.employment.reference.title': 'Si un juzgado lo declarase así',
  'client.employment.reference.lead':
    'Dos cifras de referencia a {fecha}, por si un juzgado declarase indefinido tu contrato. No son una recomendación ni una cantidad a tu favor.',
  'client.employment.reference.fixed_term_end':
    'Fin de contrato temporal (art. 49.1.c): {importe}.',
  'client.employment.reference.fixed_term_end_range':
    'Fin de contrato temporal (art. 49.1.c): entre {minimo} y {maximo}.',
  'client.employment.reference.unfair_dismissal': 'Despido improcedente (art. 56): {importe}.',
  'client.employment.reference.unfair_dismissal_range':
    'Despido improcedente (art. 56): entre {minimo} y {maximo}.',

  'client.employment.block.agreement': 'Tu convenio colectivo',
  'client.employment.block.agreement_read': 'Según tu documento, tu convenio es {convenio}.',
  'client.employment.block.agreement_read_code':
    'Según tu documento, tu convenio es el del código {codigo}.',
  'client.employment.block.agreement_figures':
    'Si metes sus cifras, la revisión las compara con tu contrato: el salario de tu categoría, la jornada anual, los días de vacaciones y el periodo de prueba.',
  'client.employment.block.public_holidays': 'Festivos',
  'client.employment.block.time_record': 'Registro de jornada',
  'client.employment.block.late_payment_interest': 'Retrasos en el pago',
  'client.employment.block.limitation': 'Plazos',
  'client.employment.block.information_model': 'Modelo de documento informativo',
  'client.employment.block.minors': 'Menores de 18 años',
  'client.employment.block.out_of_scope': 'Fuera de esta revisión',
  'client.employment.link.regcon': 'REGCON, registro de convenios colectivos',

  'client.employment.unchecked.agreement_tables': 'Las tablas salariales de tu convenio.',
  'client.employment.unchecked.bonuses': 'Los pluses y complementos que fija tu convenio.',
  'client.employment.unchecked.real_hours': 'Las horas que trabajas de verdad.',
  'client.employment.unchecked.equal_pay': 'La igualdad retributiva.',
  'client.employment.unchecked.contributions': 'La cotización a la Seguridad Social.',
  'client.employment.unchecked.net_pay': 'El salario neto y el IRPF.',
  'client.employment.unchecked.later_agreements': 'Si un acuerdo posterior cambió el contrato.',

  'client.employment.finding.smi_annual': 'Salario frente al SMI',
  'client.employment.finding.smi_prorata': 'Salario frente al SMI, en proporción a tu jornada',
  'client.employment.finding.smi_in_kind_cap': 'Salario en especie',
  'client.employment.finding.smi_temporary_120': 'Salario por jornada frente al SMI',
  'client.employment.finding.smi_absorption': 'Absorción del SMI',
  'client.employment.finding.smi_monthly': 'Nóminas frente al SMI',
  'client.employment.finding.agreement_salary': 'Salario de tu categoría, según tu dato',
  'client.employment.finding.fixed_term_presumption': 'Tipo de contrato y su causa',
  'client.employment.finding.production_6_months': 'Duración del contrato por producción',
  'client.employment.finding.production_1_year': 'Duración del contrato por producción',
  'client.employment.finding.production_one_extension': 'Prórrogas',
  'client.employment.finding.production_occasional_90': 'Días por situaciones ocasionales',
  'client.employment.finding.production_occasional_agrifood_120':
    'Días por situaciones ocasionales',
  'client.employment.finding.replacement_name_cause': 'Contrato de sustitución',
  'client.employment.finding.replacement_selection_3_months':
    'Sustitución durante un proceso de selección',
  'client.employment.finding.abolished_modalities': 'Modalidad de contrato',
  'client.employment.finding.permanent_on_breach': 'Contrato temporal fuera de la ley',
  'client.employment.finding.chaining_18_in_24': 'Contratos temporales encadenados',
  'client.employment.finding.temporary_certificate': 'Certificado de contratos temporales',
  'client.employment.finding.discontinuous_essentials': 'Contrato fijo discontinuo',
  'client.employment.finding.training_alternance_duration':
    'Duración de la formación en alternancia',
  'client.employment.finding.training_alternance_effective_work': 'Tiempo de trabajo efectivo',
  'client.employment.finding.training_alternance_no_overtime': 'Turnos, noche y horas extra',
  'client.employment.finding.training_alternance_no_trial': 'Periodo de prueba',
  'client.employment.finding.training_alternance_pay': 'Salario en alternancia',
  'client.employment.finding.training_practice_window': 'Plazo desde que acabaste los estudios',
  'client.employment.finding.training_practice_duration': 'Duración del contrato en prácticas',
  'client.employment.finding.training_practice_trial': 'Periodo de prueba',
  'client.employment.finding.training_practice_no_overtime': 'Horas extra',
  'client.employment.finding.training_practice_pay': 'Salario en prácticas',
  'client.employment.finding.training_plan_attached': 'Plan formativo',
  'client.employment.finding.training_no_new_trial': 'Periodo de prueba',
  'client.employment.finding.written_form': 'Contrato por escrito',
  'client.employment.finding.trial_limits': 'Periodo de prueba',
  'client.employment.finding.trial_temporary_1_month': 'Periodo de prueba',
  'client.employment.finding.trial_limits_2026': 'Periodo de prueba',
  'client.employment.finding.trial_temporary_proportional': 'Periodo de prueba',
  'client.employment.finding.trial_void_same_duties': 'Periodo de prueba',
  'client.employment.finding.weekly_40': 'Horas a la semana',
  'client.employment.finding.daily_9': 'Horas al día',
  'client.employment.finding.rest_12': 'Descanso entre jornadas',
  'client.employment.finding.weekly_rest_36': 'Descanso semanal',
  'client.employment.finding.break_15': 'Pausa en la jornada',
  'client.employment.finding.night_limits': 'Trabajo nocturno',
  'client.employment.finding.overtime_cap_80': 'Horas extra',
  'client.employment.finding.overtime_voluntary': 'Horas extra',
  'client.employment.finding.overtime_value': 'Horas extra incluidas en el salario',
  'client.employment.finding.time_record': 'Registro de jornada',
  'client.employment.finding.special_working_time': 'Jornadas especiales',
  'client.employment.finding.part_time_contents': 'Contrato a tiempo parcial',
  'client.employment.finding.part_time_no_overtime': 'Horas extra a tiempo parcial',
  'client.employment.finding.part_time_record': 'Resumen mensual de horas',
  'client.employment.finding.complementary_hours': 'Horas complementarias',
  'client.employment.finding.voluntary_complementary': 'Horas complementarias voluntarias',
  'client.employment.finding.holidays_30': 'Vacaciones',
  'client.employment.finding.holidays_not_paid_out': 'Vacaciones pagadas en el salario',
  'client.employment.finding.extra_pays': 'Pagas extra',
  'client.employment.finding.non_compete': 'No competencia',
  'client.employment.finding.exclusivity': 'Exclusividad',
  'client.employment.finding.retention': 'Permanencia',
  'client.employment.finding.waiver': 'Renuncia a un derecho',
  'client.employment.finding.partial_nullity': 'Nulidad parcial',
  'client.employment.finding.remote_costs': 'Gastos del teletrabajo',
  'client.employment.finding.info_elements': 'Información obligatoria',
  'client.employment.finding.info_before_start': 'Información antes de empezar',
  'client.employment.finding.info_on_request': 'Información a petición',
  'client.employment.finding.info_short_relations': 'Relaciones de cuatro semanas o menos',
  'client.employment.finding.info_short_on_request':
    'Información a petición en relaciones de cuatro semanas o menos',
  'client.employment.finding.info_model': 'Modelo de documento informativo',
  'client.employment.finding.public_holidays': 'Festivos',
  'client.employment.finding.minors_work': 'Trabajo de menores',
  'client.employment.finding.late_payment_interest': 'Retrasos en el pago',
  'client.employment.finding.limitation': 'Plazos',

  'client.employment.calculation.minimum_wage.not_published':
    'El SMI de {year} aún no se ha publicado en el BOE. Como referencia, el de {referenceYear}: {reference}. Para {year} no se calcula ninguna diferencia.',
  'client.employment.calculation.minimum_wage.not_loaded':
    'Esta revisión tiene el SMI desde {from}: los años anteriores no se comparan.',
  'client.employment.calculation.minimum_wage.pay.year': 'Salario pactado: {annual} al año.',
  'client.employment.calculation.minimum_wage.pay.month':
    'Salario pactado: {monthly} al mes en {payments} pagas, contando cada paga extra como una mensualidad: {annual} al año.',
  'client.employment.calculation.minimum_wage.pay.month_prorated':
    'Salario pactado: {monthly} al mes con las pagas extra prorrateadas: {annual} al año.',
  'client.employment.calculation.minimum_wage.pay.day':
    'Salario pactado: {daily} al día por {days}: {annual} al año.',
  'client.employment.calculation.minimum_wage.pay.hour':
    'Salario pactado: {hourly} la hora por {hours} h al año: {annual}.',
  'client.employment.calculation.minimum_wage.pay.hour_weekly':
    'Salario pactado: {hourly} la hora por {weekly} h a la semana durante los 365 días del año (365 / 7 semanas): {annual} al año.',
  'client.employment.calculation.minimum_wage.pay.hour_with_paid_rest':
    'Si tus {hours} h al año son solo de trabajo efectivo, con el descanso pagado (vacaciones y festivos, {restDays}) son {paidHours} h pagadas: {hourly} la hora, {annual} al año.',
  'client.employment.calculation.minimum_wage.pay.hours_unknown':
    'Sin las horas del contrato, un salario por hora no se puede pasar a un año.',
  'client.employment.calculation.minimum_wage.pay.extra_pays_unknown':
    'El contrato tiene {count} sin prorratear y no se sabe su importe: no se suman al año.',
  'client.employment.calculation.minimum_wage.breakdown_gap':
    'El desglose deja sin explicar {gap}: como el contrato fija el salario en una cantidad, se cuenta como un complemento fijo.',
  'client.employment.calculation.minimum_wage.excluded':
    'No se cuentan {excluded} de complementos variables o de tipo desconocido.',
  'client.employment.calculation.minimum_wage.in_kind_not_counted':
    'El salario en especie no se cuenta: el SMI se paga en dinero.',
  'client.employment.calculation.minimum_wage.prorata':
    'Jornada de {hours} h a la semana sobre {fullTime} h a tiempo completo: el SMI se aplica en proporción ({coefficient}).',
  'client.employment.calculation.minimum_wage.prorata_annual':
    'Jornada de {hours} h al año sobre {fullTime} h a tiempo completo: el SMI se aplica en proporción ({coefficient}).',
  'client.employment.calculation.minimum_wage.legal_week':
    'Se toma como tiempo completo la semana legal de 40 horas; si tu convenio fija menos, el mínimo es algo mayor.',
  'client.employment.calculation.minimum_wage.year.within':
    '{year}: SMI de {minimum}; tu salario, {pay}. No queda por debajo.',
  'client.employment.calculation.minimum_wage.year.below':
    '{year}: SMI de {minimum}; tu salario, {pay}. Faltan {difference} al año; en {days} de contrato ese año, {accrued}.',
  'client.employment.calculation.minimum_wage.year.below_no_total':
    '{year}: SMI de {minimum}; tu salario, {pay}. Faltan {difference} al año.',
  'client.employment.calculation.minimum_wage.year.effects_unverified':
    '{year}: tu salario, {pay}, queda por debajo del SMI de {minimum}, pero no está comprobado que ese SMI se aplique desde el 1 de enero; el del año anterior era {previous}.',
  'client.employment.calculation.minimum_wage.year.effects_unverified_no_previous':
    '{year}: tu salario, {pay}, queda por debajo del SMI de {minimum}, pero no está comprobado que ese SMI se aplique desde el 1 de enero.',
  'client.employment.calculation.minimum_wage.year.hours_unknown':
    '{year}: SMI de {minimum}; tu salario, {pay}. Puede quedar por debajo, pero sin las horas del contrato no se sabe.',
  'client.employment.calculation.minimum_wage.year.extra_pays_unknown':
    '{year}: SMI de {minimum}; tu salario sin las pagas extra, {pay}. Puede quedar por debajo, pero falta el importe de las pagas extra.',
  'client.employment.calculation.minimum_wage.year.training_effective_work':
    '{year}: SMI de {minimum}; tu salario, {pay}. En formación en alternancia el mínimo va en proporción al tiempo de trabajo efectivo, que esta revisión no calcula.',
  'client.employment.calculation.minimum_wage.year.salary_may_have_risen':
    '{year}: SMI de {minimum}; el salario de tu contrato, {pay}, quedaría por debajo, pero no se sabe si te lo subieron después de firmarlo. Tus nóminas de {year} lo dirán.',
  'client.employment.calculation.minimum_wage.temporary.within':
    '{year}: mínimo por jornada de {minimum} en contratos de hasta 120 días; tu salario por día, {pay}. No queda por debajo.',
  'client.employment.calculation.minimum_wage.temporary.below':
    '{year}: mínimo por jornada de {minimum} en contratos de hasta 120 días; tu salario por día, {pay}. Faltan {difference} por jornada.',
  'client.employment.calculation.minimum_wage.temporary.effects_unverified':
    '{year}: tu salario por día, {pay}, queda por debajo del mínimo por jornada de {minimum}, pero no está comprobado que se aplique desde el 1 de enero; el del año anterior era {previous}.',
  'client.employment.calculation.minimum_wage.temporary.effects_unverified_no_previous':
    '{year}: tu salario por día, {pay}, queda por debajo del mínimo por jornada de {minimum}, pero no está comprobado que se aplique desde el 1 de enero.',
  'client.employment.calculation.minimum_wage.temporary.hours_unknown':
    '{year}: mínimo por jornada de {minimum}; tu salario por día, {pay}. Sin las horas del contrato no se sabe si queda por debajo.',
  'client.employment.calculation.minimum_wage.temporary.extra_pays_unknown':
    '{year}: mínimo por jornada de {minimum}; tu salario por día, {pay}. Falta el importe de las pagas extra.',
  'client.employment.calculation.minimum_wage.temporary.training_effective_work':
    '{year}: mínimo por jornada de {minimum}; tu salario por día, {pay}. En formación en alternancia el mínimo va en proporción al trabajo efectivo.',
  'client.employment.calculation.minimum_wage.temporary.salary_may_have_risen':
    '{year}: mínimo por jornada de {minimum}; el salario por día de tu contrato, {pay}, quedaría por debajo, pero no se sabe si te lo subieron en {year}. Tus nóminas de ese año lo dirán.',
  'client.employment.calculation.minimum_wage.discontinuous_periods':
    'En un fijo discontinuo solo cuentan los periodos de actividad, así que no se da un total.',
  'client.employment.calculation.minimum_wage.total': 'En total, {total}.',
  'client.employment.calculation.minimum_wage.agreement_may_pay_more':
    'Tu convenio puede fijar un salario mayor que el SMI: está en su tabla salarial.',
  'client.employment.calculation.minimum_wage.payslip.within':
    'Nómina de {month} de {year}: {paid}; el mínimo de ese mes es {minimum}.',
  'client.employment.calculation.minimum_wage.payslip.below':
    'Nómina de {month} de {year}: {paid}; el mínimo de ese mes es {minimum}. Faltan {difference}.',
  'client.employment.calculation.minimum_wage.payslip.effects_unverified':
    'Nómina de {month} de {year}: {paid}, por debajo de {minimum}, pero no está comprobado que el SMI de ese año se aplique desde el 1 de enero.',
  'client.employment.calculation.minimum_wage.payslip.hours_unknown':
    'Nómina de {month} de {year}: {paid}, por debajo de {minimum} a tiempo completo; sin las horas del contrato no se puede aplicar la proporción.',
  'client.employment.calculation.minimum_wage.payslip.extra_pays_unknown':
    'Nómina de {month} de {year}: {paid}; el mínimo de ese mes es {minimum}, y falta el importe de las pagas extra.',
  'client.employment.calculation.minimum_wage.payslip.training_effective_work':
    'Nómina de {month} de {year}: {paid}; el mínimo a tiempo completo es {minimum}, y en formación en alternancia va en proporción al trabajo efectivo.',
  'client.employment.calculation.minimum_wage.payslip.not_compared':
    'Nómina de {month} de {year}: no es de un mes completo o tiene incidencias, así que no se compara.',
  'client.employment.calculation.minimum_wage.payslip.not_published':
    'Nómina de {month} de {year}: el SMI de {year} aún no se ha publicado; el de {referenceYear} era {reference} al mes.',
  'client.employment.calculation.minimum_wage.payslip.not_loaded':
    'Nómina de {month} de {year}: esta revisión no tiene el SMI de ese año.',
  'client.employment.calculation.minimum_wage.payslip.annual_decides':
    'Nómina de {month} de {year}: {paid}, por debajo de los {minimum} de ese mes; con las pagas extra aparte, lo que cuenta es el cómputo anual.',
  'client.employment.calculation.minimum_wage.payslip.prorated_count_unknown':
    'Nómina de {month} de {year}: {paid} con parte de las pagas extra; no se sabe cuántas van prorrateadas, así que lo que cuenta es el cómputo anual (mínimo de {minimum}).',
  'client.employment.calculation.minimum_wage.payslip.annual_within':
    'Nómina de {month} de {year}: {paid}, por debajo de los {minimum} de ese mes; pero el SMI se compara en el conjunto del año, y tu salario de {year} no queda por debajo. Un mes solo no basta.',
  'client.employment.calculation.minimum_wage.payslip.annual_unproven':
    'Nómina de {month} de {year}: {paid}, por debajo de los {minimum} de ese mes; el SMI se compara en el conjunto del año, así que hacen falta las demás nóminas de {year} para saberlo.',
  'client.employment.calculation.minimum_wage.payslip.none': 'No has metido nóminas.',
  'client.employment.calculation.minimum_wage.in_kind':
    'En especie, {inKind} al año; en dinero, {money}. La especie es el {percent} % del salario y el máximo es el 30 %.',
  'client.employment.calculation.minimum_wage.in_kind_rate':
    'Con un salario por día o por hora no se puede calcular qué parte del año es especie ({inKind} por periodo); el máximo es el 30 %.',
  'client.employment.calculation.minimum_wage.agreement.within':
    'Según tu dato, tu categoría cobra {category} al año ({minimum} con tu jornada); tu salario, {pay}, no queda por debajo.',
  'client.employment.calculation.minimum_wage.agreement.below':
    'Según tu dato, tu categoría cobra {category} al año ({minimum} con tu jornada); tu salario, {pay}, queda {difference} por debajo. Depende de tu convenio: está en su tabla salarial.',
  'client.employment.calculation.modality.before_reform':
    'Tu contrato empezó o se hizo antes del 30 de marzo de 2022: su temporalidad se rige por la norma anterior y esta versión no la revisa.',
  'client.employment.calculation.modality.permanent':
    'Es un contrato indefinido: no tiene límites de temporalidad.',
  'client.employment.calculation.modality.unknown':
    'Sin saber el tipo de contrato no se pueden comprobar sus límites.',
  'client.employment.calculation.modality.abolished':
    'Desde el 30 de marzo de 2022 ya no se puede hacer un contrato de obra o servicio: un contrato temporal solo cabe por circunstancias de la producción o por sustitución.',
  'client.employment.calculation.modality.outdated_label':
    'El contrato usa un nombre de antes de la reforma de 2022; se revisa como el tipo actual que le corresponde.',
  'client.employment.calculation.modality.permanent_on_breach':
    'El artículo 15.4 del Estatuto de los Trabajadores dice que, en un caso como el tuyo, la persona adquiere la condición de fija.',
  'client.employment.calculation.modality.rule_in_doubt':
    'La norma en que se apoya está en duda ese día, así que solo se pide revisarlo.',
  'client.employment.calculation.modality.cause_stated':
    'Según lo que has contestado, el contrato explica la causa y las circunstancias.',
  'client.employment.calculation.modality.cause_missing':
    'Según lo que has contestado, el contrato no explica la causa, las circunstancias o su relación con la duración, como pide el art. 15.1.',
  'client.employment.calculation.modality.cause_unknown':
    'No sabes si el contrato explica la causa y las circunstancias.',
  'client.employment.calculation.modality.duration': 'El contrato dura {duracion}.',
  'client.employment.calculation.modality.duration_so_far':
    'Sin fecha de fin, el contrato lleva {duracion} hasta hoy.',
  'client.employment.calculation.modality.no_end_date':
    'Sin fecha de fin no se puede saber si pasará del límite.',
  'client.employment.calculation.modality.production_within':
    'No pasa de 6 meses, el límite del art. 15.2.',
  'client.employment.calculation.modality.production_agreement_year':
    'Pasa de 6 meses: solo cabe si tu convenio sectorial amplía la duración, hasta un año.',
  'client.employment.calculation.modality.production_over_year':
    'Pasa de un año, el máximo del art. 15.2 incluso con convenio.',
  'client.employment.calculation.modality.extensions':
    'Ha tenido {prorrogas}; el art. 15.2 permite una sola.',
  'client.employment.calculation.modality.occasional_not_continuous':
    'La ley añade que esos días «no podrán ser utilizados de manera continuada» (art. 15.2). Con un solo contrato no se ve cómo reparte la empresa sus días del año, así que la revisión no lo comprueba.',
  'client.employment.calculation.modality.occasional_days':
    'En {anio}, {dias} de contrato; el límite para situaciones ocasionales es de {limite} al año.',
  'client.employment.calculation.modality.occasional_agrifood':
    'En el sector agroalimentario el límite es de 120 días, y esta revisión no sabe tu sector.',
  'client.employment.calculation.modality.replacement_stated':
    'Según lo que has contestado, el contrato dice a quién sustituyes y por qué.',
  'client.employment.calculation.modality.replacement_missing':
    'Según lo que has contestado, al contrato le falta el nombre de la persona sustituida o la causa, que pide el art. 15.3.',
  'client.employment.calculation.modality.replacement_unknown':
    'No sabes si el contrato dice a quién sustituyes y por qué.',
  'client.employment.calculation.modality.selection_within':
    'No pasa de 3 meses, el máximo para cubrir un puesto durante un proceso de selección; tu convenio puede fijar menos.',
  'client.employment.calculation.modality.selection_over':
    'Pasa de 3 meses, el máximo para cubrir un puesto durante un proceso de selección.',
  'client.employment.calculation.modality.training_too_short':
    'Dura menos de {minimo}, el mínimo legal (entre {minimo} y {maximo}). Puede que acabara antes por otra causa.',
  'client.employment.calculation.modality.training_too_long':
    'Pasa de {maximo}, el máximo legal (entre {minimo} y {maximo}).',
  'client.employment.calculation.modality.training_within':
    'Está entre {minimo} y {maximo}, lo que fija la ley.',
  'client.employment.calculation.modality.training_max_disability':
    'Las bajas y otras suspensiones paran la cuenta, y con discapacidad el máximo puede ser mayor.',
  'client.employment.calculation.modality.practice_window':
    'Se hizo {meses} después de acabar los estudios; el límite es de {limite}.',
  'client.employment.calculation.modality.practice_window_disability_unknown':
    'Con una discapacidad el límite es de 5 años, y no sabemos si es tu caso.',
  'client.employment.calculation.modality.effective_work':
    'Año {anio} del contrato: {porcentaje} % de trabajo efectivo; el máximo es el {limite} %.',
  'client.employment.calculation.modality.effective_work_unknown':
    'No has metido el porcentaje de trabajo efectivo.',
  'client.employment.calculation.modality.alternance_shifts_or_night':
    'En formación en alternancia no se trabaja a turnos ni de noche, salvo de forma excepcional si la formación lo necesita.',
  'client.employment.calculation.modality.plan_attached':
    'Según lo que has contestado, el contrato lleva el plan formativo individual.',
  'client.employment.calculation.modality.plan_missing':
    'Según lo que has contestado, el contrato no lleva el plan formativo individual que pide el art. 11.4.c.',
  'client.employment.calculation.modality.plan_unknown':
    'No sabes si el contrato lleva el plan formativo individual.',
  'client.employment.calculation.modality.studies_end_unknown':
    'Sin la fecha en que acabaste los estudios no se puede comprobar el plazo.',
  'client.employment.calculation.modality.written_missing':
    'Según lo que has contestado, no tienes contrato por escrito, y tu tipo de contrato tiene que hacerse por escrito (art. 8.2).',
  'client.employment.calculation.modality.written_unknown':
    'No sabes si tienes contrato por escrito, y tu tipo de contrato tiene que hacerse por escrito.',
  'client.employment.calculation.modality.discontinuous_stated':
    'Según lo que has contestado, el contrato dice el periodo de actividad, la jornada y su distribución.',
  'client.employment.calculation.modality.discontinuous_missing':
    'Según lo que has contestado, al contrato le falta el periodo de actividad, la jornada o su distribución, que pide el art. 16.2, aunque sea de forma estimada.',
  'client.employment.calculation.modality.discontinuous_unknown':
    'No sabes si el contrato dice el periodo de actividad, la jornada y su distribución.',
  'client.employment.calculation.chaining.no_history':
    'Sin tu vida laboral no se pueden sumar tus contratos. El art. 15.5 pone un límite de 18 meses dentro de 24 con dos o más contratos por circunstancias de la producción.',
  'client.employment.calculation.chaining.within':
    'En la ventana de 24 meses con más días, {contratos} suman {dias}; el límite es de 18 meses ({limite}).',
  'client.employment.calculation.chaining.history_incomplete':
    'En la lista faltan contratos más antiguos de tu vida laboral: si alguno es con la misma empresa, podría sumar. Con lo que hay no se puede confirmar que estés dentro del límite.',
  'client.employment.calculation.chaining.near_limit':
    'En una ventana de 24 meses, {contratos} suman {dias}, tan cerca del límite de 18 meses ({limite}) que depende de cómo se cuenten el primer y el último día.',
  'client.employment.calculation.chaining.exceeds':
    'En una ventana de 24 meses, {contratos} suman {dias}, más que los 18 meses ({limite}) del art. 15.5.',
  'client.employment.calculation.chaining.permanent':
    'El artículo 15.5 del Estatuto de los Trabajadores dice que, en un caso como el tuyo, la persona adquiere la condición de fija.',
  'client.employment.calculation.chaining.depends_on_cutoff':
    'Depende de qué contrato anterior a la reforma cuenta: el vigente el 31 de diciembre de 2021 o el vigente el 30 de marzo de 2022.',
  'client.employment.calculation.chaining.depends_on_group':
    'Depende de si cuentan los contratos con otras empresas del grupo o a través de una ETT.',
  'client.employment.calculation.chaining.depends_on_overlap':
    'Depende de si los contratos que se solapan son uno solo o varios.',
  'client.employment.calculation.chaining.same_group_not_counted':
    'No se han sumado {contratos} con otras empresas del grupo o a través de una ETT.',
  'client.employment.calculation.chaining.kind_unknown_not_counted':
    'No se han sumado {contratos} con la misma empresa cuyo tipo no sabes.',
  'client.employment.calculation.clause.partial_nullity':
    'Esa parte del contrato se sustituye por lo que dice la ley y el resto sigue valiendo (art. 9.1).',
  'client.employment.calculation.trial.amount_days': '{amount}',
  'client.employment.calculation.trial.amount_weeks': '{amount}',
  'client.employment.calculation.trial.amount_months': '{amount}',
  'client.employment.calculation.trial.within_legal_limit':
    'Periodo de prueba de {trial}; el límite legal es de {months}.',
  'client.employment.calculation.trial.over_legal_limit':
    'Periodo de prueba de {trial}; pasa del límite legal de {months}, aunque tu convenio puede fijar otro.',
  'client.employment.calculation.trial.within_your_agreement':
    'Periodo de prueba de {trial}; según tu dato, tu convenio permite {months}.',
  'client.employment.calculation.trial.over_your_agreement':
    'Periodo de prueba de {trial}; según tu dato, tu convenio permite {months}, y lo pasa.',
  'client.employment.calculation.trial.temporary_end_unknown':
    'Sin fecha de fin no se sabe si el contrato dura 6 meses o menos; si es así, el límite es de {months}.',
  'client.employment.calculation.trial.over_legal_limit_justified':
    'Periodo de prueba de {trial}; pasa del límite legal de {months}, y solo un convenio que justifique un periodo más largo puede permitirlo.',
  'client.employment.calculation.trial.within_legal_limit_days':
    'Periodo de prueba de {trial}; en un contrato de menos de 6 meses el límite legal es de {days}, la parte proporcional de 1 mes.',
  'client.employment.calculation.trial.over_legal_limit_days':
    'Periodo de prueba de {trial}; en un contrato de menos de 6 meses el límite legal es de {days}, la parte proporcional de 1 mes, y solo un convenio que justifique un periodo más largo puede permitir más.',
  'client.employment.calculation.trial.agreement_above_legal_limit':
    'Periodo de prueba de {trial}; según tu dato, tu convenio permite {months}, más que el límite legal, y solo vale si el convenio lo justifica.',
  'client.employment.calculation.trial.end_unknown_proportional':
    'Sin fecha de fin no se sabe cuánto dura el contrato; si dura menos de 6 meses, el límite legal es menor que 1 mes, en proporción a su duración.',
  'client.employment.calculation.trial.void_alternance':
    'En un contrato de formación en alternancia no cabe periodo de prueba, y el tuyo pone {trial}.',
  'client.employment.calculation.trial.void_after_training':
    'Si sigues en la empresa después de un contrato formativo, no cabe un periodo de prueba nuevo, y el tuyo pone {trial}.',
  'client.employment.calculation.trial.void_same_duties':
    'Según lo que has contestado, ya habías hecho este trabajo en la empresa, y entonces no cabe periodo de prueba; el tuyo pone {trial}.',
  'client.employment.calculation.trial.not_in_writing':
    'El periodo de prueba solo cabe si se pacta por escrito, y según lo que has contestado no tienes contrato por escrito; el tuyo sería de {trial}.',
  'client.employment.calculation.working_time.weekly_hours_agreed':
    'El contrato fija {hours} h a la semana; el máximo legal es de 40 h de media.',
  'client.employment.calculation.working_time.weekly_hours_scheduled':
    'Tu horario suma {hours} h a la semana; el máximo legal es de 40 h de media.',
  'client.employment.calculation.working_time.irregular_distribution':
    'Con una distribución irregular, el límite de 40 h es de media en el año.',
  'client.employment.calculation.working_time.time_worked_counts':
    'El límite es de trabajo efectivo de media en el año: las pausas o los turnos pueden bajar la cuenta.',
  'client.employment.calculation.working_time.longest_day':
    'El día más largo es el {day}, con {hours} h; el límite es de 9 h ordinarias, salvo que tu convenio o un acuerdo las repartan de otra forma.',
  'client.employment.calculation.working_time.shortest_rest':
    'El descanso más corto entre dos jornadas es de {hours} h; el mínimo es de 12 h.',
  'client.employment.calculation.working_time.longest_rest':
    'El descanso más largo de la semana es de {hours} h; el mínimo es de 36 h seguidas.',
  'client.employment.calculation.working_time.special_regimes':
    'Algunos sectores y los cambios de turno tienen reglas especiales que permiten acortarlo con compensación (RD 1561/1995).',
  'client.employment.calculation.working_time.longest_stretch':
    'El tramo seguido más largo es de {hours} h; a partir de 6 h seguidas hay una pausa de al menos 15 minutos.',
  'client.employment.calculation.working_time.night_hours_in_schedule':
    'Tu horario tiene al menos 3 h de noche en {days} a la semana.',
  'client.employment.calculation.working_time.night_average':
    'De media trabajas {hours} h al día; en trabajo nocturno el límite es de 8 h.',
  'client.employment.calculation.working_time.night_overtime':
    'Quien trabaja de noche no hace horas extra, y tu contrato las pacta.',
  'client.employment.calculation.working_time.overtime_not_allowed':
    'En tu tipo de contrato no se hacen horas extra, salvo para prevenir o reparar daños urgentes (art. 35.3).',
  'client.employment.calculation.working_time.overtime_as_needed':
    'El contrato te obliga a las horas extra que hagan falta, sin límite; la ley pone un máximo de {cap} h al año.',
  'client.employment.calculation.working_time.overtime_hours':
    'El contrato pacta {hours} h extra al año; el máximo legal para tu jornada es de {cap} h.',
  'client.employment.calculation.working_time.overtime_rest_not_counted':
    'Las horas compensadas con descanso en los 4 meses siguientes no cuentan para ese máximo.',
  'client.employment.calculation.working_time.time_record':
    'La empresa registra cada día el inicio y el final de tu jornada, y tienes derecho a verlo (art. 34.9).',
  'client.employment.calculation.part_time.hours_missing':
    'El contrato no dice cuántas horas trabajas.',
  'client.employment.calculation.part_time.distribution_missing':
    'El contrato no dice cómo se reparten tus horas.',
  'client.employment.calculation.part_time.full_time_presumed':
    'Sin eso, el art. 12.4.a presume que el contrato es a jornada completa, salvo prueba en contrario.',
  'client.employment.calculation.part_time.complementary_under_10_hours':
    'Con {hours} h a la semana no caben horas complementarias: el mínimo es de 10 h.',
  'client.employment.calculation.part_time.complementary_percent':
    'Las horas complementarias pactadas son el {percent} % de las ordinarias; el límite es el {cap} %, y tu convenio puede subirlo hasta el {agreementMax} %.',
  'client.employment.calculation.part_time.complementary_notice':
    'Te avisan con {days} de antelación; el mínimo es de {minimum}, salvo que tu convenio fije menos.',
  'client.employment.calculation.part_time.voluntary_percent':
    'Las horas complementarias voluntarias son el {percent} %; el límite es el {cap} %, y tu convenio puede subirlo hasta el {agreementMax} %.',
  'client.employment.calculation.part_time.voluntary_needs_open_ended':
    'Las horas complementarias voluntarias solo caben en contratos indefinidos.',
  'client.employment.calculation.part_time.monthly_summary':
    'A tiempo parcial, tienes derecho a una copia del resumen de tus horas de cada mes junto con la nómina (art. 12.4.c).',
  'client.employment.calculation.holidays.calendar_days':
    'El contrato fija {days} naturales de vacaciones; el mínimo legal es de 30.',
  'client.employment.calculation.holidays.working_days':
    'El contrato fija {days} laborables de vacaciones.',
  'client.employment.calculation.holidays.working_days_equivalent':
    '{days} laborables con {week} de trabajo a la semana equivalen a unos {calendar} naturales.',
  'client.employment.calculation.holidays.counted_in_calendar_days':
    'El art. 38.1 del Estatuto de los Trabajadores fija el mínimo en días naturales, {minimum}, y la ley no dice a cuántos días laborables equivalen: por eso no se puede comprobar si los de tu contrato llegan al mínimo.',
  'client.employment.calculation.holidays.usual_equivalence':
    'La ley fija 30 días naturales y no dice a cuántos laborables equivalen. Con tu semana de trabajo, la equivalencia habitual es de {minimum} laborables, la misma que usa la revisión del finiquito.',
  'client.employment.calculation.holidays.under_your_agreement':
    'Según tu dato, tu convenio da {agreed}.',
  'client.employment.calculation.holidays.span_unknown':
    'Sin fecha de fin no se sabe si te corresponden los 30 días enteros o la parte proporcional.',
  'client.employment.calculation.holidays.prorated_entitlement':
    'Para un contrato de {span}, la parte proporcional de 30 días es de {entitled}, aunque el art. 38.1 no lo dice expresamente.',
  'client.employment.calculation.holidays.may_be_annual':
    'La cifra del contrato puede ser al año y no solo para este contrato.',
  'client.employment.calculation.holidays.prorated_if_temporary':
    'Solo un contrato temporal cuenta la parte proporcional; si es indefinido, son 30 días.',
  'client.employment.calculation.holidays.under_your_agreement_prorated':
    'Según tu dato, tu convenio da {agreed} al año: {entitled} para este contrato.',
  'client.employment.calculation.holidays.included_in_salary':
    'Las vacaciones no se pueden cambiar por dinero mientras sigue el contrato (art. 38.1).',
  'client.employment.calculation.holidays.short_temporary_exception':
    'En contratos temporales de hasta {days}, la norma del SMI permite pagar las vacaciones con el salario de cada día cuando las vacaciones no se disfrutan dentro del tiempo que dura el contrato.',
  'client.employment.calculation.extra_pays.count': 'El contrato fija {count} al año.',
  'client.employment.calculation.extra_pays.amount_by_agreement': 'Su importe lo fija tu convenio.',
  'client.employment.calculation.extra_pays.one_may_be_prorated':
    'La ley prevé 2 pagas extra al año; puede que la otra vaya prorrateada.',
  'client.employment.calculation.extra_pays.prorated_by_agreement':
    'Las pagas extra van prorrateadas: el art. 31 prevé que eso lo acuerde el convenio.',
  'client.employment.calculation.extra_pays.none_over_minimum':
    'Tu salario de {year}, {annual} al año, llega al SMI, que es de {minimum}. El art. 31 da derecho a dos pagas extra, pero su importe lo fija tu convenio, que también puede repartirlas en las 12 nóminas: puede que tu salario ya las lleve dentro.',
  'client.employment.calculation.extra_pays.none_below_minimum':
    'Sin pagas extra, tu salario de {year}, {annual} al año, no llega al SMI, que es de {minimum} y ya cuenta las dos pagas (art. 31). Esa falta se cuenta en el punto del salario mínimo; la cuantía de cada paga la fija tu convenio.',
  'client.employment.calculation.extra_pays.none_pay_unknown':
    'El art. 31 da derecho a dos pagas extra, y el convenio puede repartirlas en las 12 nóminas; sin saber tu salario al año no se puede comprobar si van dentro.',
  'client.employment.calculation.extra_pays.in_daily_minimum':
    'En un contrato temporal de hasta {days} pagado por días, el mínimo por jornada ya incluye las pagas extra, los domingos y los festivos (art. 4.1 del real decreto del SMI de cada año).',
  'client.employment.calculation.extra_pays.may_be_in_daily_minimum':
    'En servicios de hasta {days}, el mínimo por jornada puede incluir las pagas extra, los domingos y los festivos (art. 4.1 del real decreto del SMI de cada año): si tu salario las lleva dentro, no faltan.',
  'client.employment.calculation.clauses.months_unknown': 'No has metido cuánto dura.',
  'client.employment.calculation.clauses.non_compete_months':
    'El pacto dura {months}; el máximo es de {cap}.',
  'client.employment.calculation.clauses.non_compete_no_compensation':
    'El pacto de no competencia no prevé una compensación económica, que el art. 21.2 pide.',
  'client.employment.calculation.clauses.non_compete_adequacy':
    'Prevé una compensación; esta revisión no puede valorar si es adecuada.',
  'client.employment.calculation.clauses.non_compete_compensation_unknown':
    'No sabes si el pacto prevé una compensación económica.',
  'client.employment.calculation.clauses.retention_months':
    'El compromiso de permanencia dura {months}; el máximo es de {cap}.',
  'client.employment.calculation.clauses.retention_training_missing':
    'La permanencia solo cabe tras una especialización profesional pagada por la empresa, y la cláusula no la menciona.',
  'client.employment.calculation.clauses.exclusivity_compensated':
    'La exclusividad prevé una compensación expresa.',
  'client.employment.calculation.clauses.exclusivity_no_compensation':
    'La exclusividad no prevé una compensación expresa.',
  'client.employment.calculation.clauses.exclusivity_compensation_unknown':
    'No sabes si la exclusividad prevé una compensación.',
  'client.employment.calculation.clauses.waiver_holidays':
    'Renuncia a las vacaciones: los derechos que da la ley no se pueden renunciar (art. 3.5).',
  'client.employment.calculation.clauses.waiver_salary':
    'Renuncia a parte del salario: los derechos que da la ley no se pueden renunciar (art. 3.5).',
  'client.employment.calculation.clauses.waiver_severance':
    'Renuncia a la indemnización legal: los derechos que da la ley no se pueden renunciar (art. 3.5).',
  'client.employment.calculation.clauses.waiver_other':
    'Si lo que se renuncia es un derecho que da la ley, la renuncia no vale (art. 3.5).',
  'client.employment.calculation.clauses.overtime_hours_unknown':
    'Sin las horas extra pactadas no se puede comparar con el máximo de 80 h al año.',
  'client.employment.calculation.clauses.overtime_included':
    'El salario «incluye» las horas extra; la hora extra nunca se paga por debajo de la ordinaria (art. 35.1).',
  'client.employment.calculation.clauses.hourly_pay':
    'Con {hours} h reales a la semana, tu salario sale a {euros} la hora.',
  'client.employment.calculation.clauses.agreement_hourly_pay':
    'Según tus datos del convenio, la hora ordinaria de tu categoría sale a {euros}.',
  'client.employment.calculation.clauses.remote_share_unknown':
    'No has metido qué parte de tu jornada es teletrabajo.',
  'client.employment.calculation.clauses.remote_not_regular':
    'El teletrabajo es el {percent} % de tu jornada; la ley de trabajo a distancia se aplica desde el {regular} %.',
  'client.employment.calculation.clauses.remote_costs_on_worker':
    'Con teletrabajo regular, los gastos de equipos y medios no pueden ir a tu cargo (Ley 10/2021, art. 12).',
  'client.employment.calculation.clauses.remote_costs_unknown':
    'No sabes si la cláusula pone a tu cargo los gastos del teletrabajo.',
  'client.employment.calculation.information.present':
    'Está en el contrato o en un documento aparte.',
  'client.employment.calculation.information.by_reference':
    'Remite a la ley o al convenio, como se permite para este punto.',
  'client.employment.calculation.information.reference_not_allowed':
    'Para este punto no basta con remitir a la ley o al convenio.',
  'client.employment.calculation.information.reference_covers_part':
    'La remisión a la ley o al convenio solo vale para una parte de este punto.',
  'client.employment.calculation.information.missing_before_start':
    'La empresa tenía que dártelo por escrito antes de que empezaras (art. 7.1).',
  'client.employment.calculation.information.missing_on_request':
    'Puedes pedirlo por escrito y la empresa tiene 30 días hábiles para dártelo.',
  'client.employment.calculation.information.missing_short_on_request':
    'Puedes pedirlo por escrito y la empresa tiene 10 días hábiles para dártelo.',
  'client.employment.calculation.information.protocol_always':
    'El plan de igualdad solo hace falta si la empresa tiene uno, pero el protocolo contra el acoso sexual y por razón de sexo hay que darlo siempre (art. 3.2.l).',
  'client.employment.calculation.information.only_if_used':
    'Solo hace falta si la empresa lo usa o lo tiene, y eso el contrato no lo dice.',
  'client.employment.calculation.information.unknown': 'No sabes si está.',
  'client.employment.calculation.information.temporary_cause':
    'En un contrato temporal tiene que decir con precisión la causa, las circunstancias y su relación con la duración.',
  'client.employment.calculation.information.agreement.named':
    'El contrato nombra tu convenio: en él están tu tabla salarial, tus pluses y tu jornada.',
  'client.employment.calculation.information.agreement.not_named':
    'El contrato no nombra tu convenio. Desde el 5 de octubre de 2026 tiene que constar con su código y su fecha de publicación.',
  'client.employment.calculation.information.agreement.where':
    'Los convenios se publican en el BOE o en el boletín de tu provincia o comunidad, y están en el registro público REGCON.',
  'client.employment.calculation.information.agreement.sector_salary_amount_priority':
    'Desde 2022, en el salario base y los complementos manda el convenio del sector sobre el de empresa (art. 84.2).',
  'client.employment.calculation.information.public_holidays':
    'Tienes hasta 14 fiestas laborales al año, retribuidas y que no se recuperan (art. 37.2).',
  'client.employment.calculation.information.late_payment_interest':
    'Si la empresa se retrasa en pagarte el salario, el interés por mora es del 10 % de la cantidad pagada con retraso (art. 29.3).',
  'client.employment.calculation.information.limitation':
    'Lo que nace del contrato prescribe al año de terminar; para cantidades, al año desde que se pudieron pedir (art. 59).',
  'client.employment.calculation.information.model':
    'El RD 723/2026 prevé un modelo oficial de documento informativo del servicio público de empleo.',
  'client.employment.calculation.information.minors.hours':
    'Con menos de 18 años no se trabajan más de 8 horas al día, contando la formación.',
  'client.employment.calculation.information.minors.no_night_or_overtime':
    'Tampoco se trabaja de noche ni se hacen horas extra.',
  'client.employment.calculation.information.minors.rest':
    'Hay al menos dos días seguidos de descanso a la semana y, con más de 4 h y media seguidas, una pausa de 30 minutos.',
  'client.employment.calculation.information.out_of_scope.special_relationship':
    'Las relaciones laborales especiales tienen sus propias normas, que esta versión no revisa.',
  'client.employment.calculation.information.out_of_scope.public_servant':
    'El personal funcionario tiene su propio régimen, que esta versión no revisa.',
  'client.employment.calculation.information.out_of_scope.temp_agency':
    'Los contratos por empresas de trabajo temporal tienen reglas propias, que esta versión no revisa.',
  'client.employment.calculation.information.out_of_scope.relief':
    'El contrato de relevo tiene reglas propias, que esta versión no revisa.',

  'employment.documents.start_help':
    'Puedes subir tu contrato y los demás papeles de tu trabajo para rellenar los datos con lo que se lea en ellos, o escribirlos tú. Antes de revisar nada, confirmas cada dato.',
  'employment.documents.upload':
    'Sube tu contrato y, si los tienes, nóminas, la oferta de empleo y tu vida laboral',
  'employment.documents.files_hint':
    'El contrato con sus anexos y, si los tienes, tus nóminas, la oferta de empleo o tu vida laboral, en el orden que sea. Hasta 25 fotos o páginas de PDF en total. Las fotos y las páginas de los PDF se convierten en imágenes en tu dispositivo antes de enviarse.',
  'employment.documents.consent':
    'Doy mi consentimiento explícito para que una IA lea estos documentos y rellene el formulario. Sé que pueden incluir datos sensibles, como la afiliación a un sindicato, una baja médica o una discapacidad. Se leen en la Unión Europea y no se guardan.',
  'employment.pass.title': 'El detalle, el informe y la carta',
  'employment.pass.text':
    'Por 4,99 € ves qué puntos de tu contrato son y el cálculo paso a paso de cada uno (año a año y nómina a nómina, con la norma que aplica y su fuente) y descargas el informe en PDF y, si tu revisión tiene puntos para ella, la carta a la empresa. Se generan en tu dispositivo.',
  'employment.pass.claim_title': 'Qué puntos son y qué dice la ley de cada uno',
  'employment.pass.quiet_text':
    'Con los datos que has metido, nada queda por debajo de lo que garantiza la ley ni por encima de sus límites. Si aun así quieres tenerlo por escrito, el informe en PDF con cada punto cuesta 4,99 €.',
  'employment.pass.price':
    '4,99 € con IVA incluido. Un solo pago, sin cuenta ni suscripción. El pase dura 7 días y solo vale en este navegador, también para las revisiones del finiquito y del alquiler: en ese tiempo puedes rehacer o corregir tu revisión, leer hasta 15 paquetes de documentos y volver a ver el detalle y descargar el informe y la carta sin pagar otra vez. En otro dispositivo, en una ventana privada o si borras los datos de navegación, se pierde.',
  'employment.pass.paid_help':
    'Si pagaste desde este navegador y no ves el detalle ni las descargas, recupera aquí tu pase. Solo funciona en el navegador con el que pagaste.',
  'employment.pass.waiver':
    'Quiero ver el detalle y el informe ahora. Sé que, al ser contenido digital que se entrega al momento, pierdo el derecho de desistimiento (art. 103.m de la Ley General para la Defensa de los Consumidores y Usuarios).',
  'employment.pass.download_information_letter':
    'Descargar la carta que pide la información por escrito (PDF, gratis)',
  'employment.pass.download_certificate_request':
    'Descargar la petición del certificado de contratos temporales (PDF, gratis)',
  'employment.pass.download_company_letter': 'Descargar la carta a la empresa (PDF)',
  'employment.pass.letter_note':
    'Las cartas son plantillas. Se descargan en tu dispositivo y no se envían desde aquí: usarlas o no, y cómo, es decisión tuya.',
  'employment.letters.title': 'Cartas que puedes descargar gratis',
  'employment.letters.text':
    'Estas cartas solo piden información y se descargan gratis. Se generan en tu dispositivo.',
  'employment.letter.legend': 'Tus datos para las cartas (opcional)',
  'employment.letter.id': 'DNI o NIE (opcional)',
  'employment.letter.workplace': 'Centro de trabajo',
  'employment.letter.privacy':
    'Estos datos solo se usan para rellenar las cartas en tu dispositivo; no se envían ni se guardan.',
  'client.documents.kind.employment_contract': 'Contrato de trabajo',
  'client.documents.kind.job_offer': 'Oferta de empleo',
  'client.documents.source.employment_contract': 'el contrato',
  'client.documents.source.job_offer': 'la oferta de empleo',
  'client.employment.documents.mark_derived':
    'Sale de lo leído en tus documentos · confianza {nivel}',
  'client.employment.documents.quote.modality': 'Cómo llama tu contrato a su modalidad',
  'client.employment.documents.quote.causeStated': 'Lo que dice tu contrato sobre su causa',
  'client.employment.documents.quote.replacementCauseStated':
    'Lo que dice tu contrato sobre su causa',
  'client.employment.documents.quote.agreementNamed': 'El convenio que nombran tus documentos',
  'client.employment.documents.quote.categorySalary':
    'La categoría o el grupo que dicen tus documentos',
  'client.employment.documents.quote.hasSchedule': 'Lo que dice tu contrato sobre el horario',
  'client.employment.documents.quote_note':
    'Copiado tal cual del documento: compáralo con lo que marcas aquí.',
  'client.employment.documents.agreement_with_code': '{nombre} (código {codigo})',
  'client.employment.documents.agreement_code': 'Código {codigo}',
  'client.employment.documents.conflict.category':
    'La categoría o el grupo no es el mismo en el contrato y en alguna nómina: compáralos con tus documentos, porque el salario de tu convenio depende de ella.',
  'client.employment.documents.conflict.agreementName':
    'El convenio no es el mismo en el contrato y en alguna nómina: compáralos con tus documentos.',
  'client.employment.documents.lines_left_out':
    'En los devengos salariales de cada nómina se suman el salario base y los complementos fijos. No se han sumado: {lineas}. Si alguno debe contar, corrige la cifra en la hoja de nóminas.',
  'client.employment.documents.line.variable': 'incentivos y otros pluses variables',
  'client.employment.documents.line.overtime': 'horas extra',
  'client.employment.documents.line.complementary_hours': 'horas complementarias',
  'client.employment.documents.line.extra_pay': 'pagas extra cobradas ese mes',
  'client.employment.documents.line.expenses': 'dietas y gastos',
  'client.employment.documents.line.one_off': 'atrasos y pagos sueltos',
  'client.employment.documents.line.other': 'otros conceptos',
  'client.employment.documents.payslip_no_lines':
    'De alguna nómina no se han leído sus devengos: escribe tú la cifra en la hoja de nóminas.',
  'client.employment.documents.payslip_partial':
    'De la nómina más antigua puede que solo se hayan leído algunos devengos, así que no se ha sumado su cifra: escríbela tú en la hoja de nóminas.',
  'client.employment.documents.extras_in_twelve':
    'El contrato dice 12 pagas con las extra prorrateadas, así que las pagas extra parecen ir dentro de esas 12. Dinos en la hoja de salario cuántas son y si van prorrateadas.',
  'client.employment.documents.offer_period':
    'La oferta no da el salario al año, así que no se ha pasado: escribe tú la cifra anual en la hoja de la oferta.',
  'client.employment.documents.cut.salaryParts':
    'El contrato desglosa el salario en más partes de las que se leen de una vez: se han leído {n}. Compara el desglose con tu contrato.',
  'client.employment.documents.cut.clauses':
    'El contrato tiene más cláusulas de las que se leen de una vez: se han leído {n}. Añade tú las que falten.',
  'client.employment.documents.cut.payslips':
    'Has subido más nóminas de las que se leen de una vez: se han leído las {n} más recientes.',
  'client.employment.documents.cut.lines':
    'Tus nóminas tienen más devengos de los que se leen de una vez: se han leído los {n} más recientes, así que las nóminas más antiguas pueden quedar incompletas.',
  'client.employment.documents.cut.contracts':
    'Tu vida laboral tiene más filas de las que se leen de una vez: se han leído las {n} más recientes, y la lista queda marcada como incompleta.',
  'client.employment.documents.cut.unknown':
    'Alguna lista de tus documentos tenía más filas de las que se leen de una vez: se han leído las más recientes. Compara las listas con tus documentos.',
  'client.employment.documents.rows_cut':
    'Se ha leído más de lo que cabe en alguna lista: compara sus filas con tus documentos y completa lo que falte.',
  'client.employment.documents.check.end_before_start':
    'Alguna fecha de fin leída es anterior a la de inicio, en el contrato, en una nómina o en tu vida laboral: revisa esas fechas.',
  'client.employment.documents.check.payslip_not_whole_month':
    'Alguna nómina no cubre el mes entero: revisa en la hoja de nóminas si trabajaste el mes completo.',
  'client.employment.documents.check.payslip_lines_do_not_sum':
    'Los devengos leídos de alguna nómina no suman su total devengado: revisa las cifras de la hoja de nóminas.',
  'client.employment.documents.check.hours_over_week':
    'Las horas a la semana leídas son demasiadas para una semana de trabajo: revísalas.',
  'client.employment.documents.check.salary_period_mismatch':
    'El salario al mes por el número de pagas no da el salario al año que dice el contrato: revisa el salario y las pagas extra.',
  'client.employment.documents.error.pass_invalid':
    'Tu pase ya no sirve para leer documentos en este navegador; el detalle sigue disponible hasta que caduque. Prueba otra vez con una lectura gratis o rellena a mano.',
  'client.employment.documents.error.pass_exhausted':
    'Ya has usado las 15 lecturas de tu pase. Puedes rellenar a mano; el detalle sigue disponible.',
  'client.employment.documents.pass.issued':
    'Pago recibido. Ya puedes ver el detalle de cada punto y descargar el informe.',
  'client.employment.documents.pass.lost':
    'Hemos vuelto del pago, pero la revisión no se ha podido recuperar. Repítela y verás el detalle y las descargas.',
  'client.employment.report.title': 'Revisión de tu contrato de trabajo',
  'client.employment.report.intro':
    'Este informe compara tu contrato con lo que marca la ley, punto por punto, con los datos que confirmaste en la revisión. Donde el resultado depende de una respuesta «No lo sé», da cada lectura. Informa sobre la ley y no es asesoramiento jurídico.',
  'client.employment.report.footer':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Normas y SMI según su estado el {fecha}.',
  'client.employment.report.filename': 'eslojusto-informe-contrato.pdf',
  'client.employment.report.your_data': 'Tus datos',
  'client.employment.report.start': 'Fecha de inicio',
  'client.employment.report.end': 'Fecha de fin',
  'client.employment.report.no_end': 'Sin fecha de fin',
  'client.employment.report.modality': 'Tipo de contrato',
  'client.employment.report.salary': 'Salario bruto',
  'client.employment.report.salary_per.year': '{importe} al año',
  'client.employment.report.salary_per.month': '{importe} al mes',
  'client.employment.report.salary_per.day': '{importe} al día',
  'client.employment.report.salary_per.hour': '{importe} la hora',
  'client.employment.report.payments': 'Pagas al año',
  'client.employment.report.weekly_hours': 'Horas a la semana',
  'client.employment.report.annual_hours': 'Horas al año',
  'client.employment.report.full_time': 'Jornada completa de tu convenio',
  'client.employment.report.category_salary': 'Salario de tu categoría',
  'client.employment.report.trial': 'Periodo de prueba',
  'client.employment.report.holidays': 'Vacaciones',
  'client.employment.report.holidays_calendar': '{dias} días naturales',
  'client.employment.report.holidays_working': '{dias} días laborables',
  'client.employment.report.payslips': 'Nóminas',
  'client.employment.report.history': 'Contratos en tu vida laboral',
  'client.employment.report.no_figure': 'Sin dato',
  'client.employment.report.summary': 'Resumen',
  'client.employment.report.points': 'Punto por punto',
  'client.employment.report.how': 'Cómo se calcula',
  'client.employment.report.information': 'Para que lo tengas en cuenta',
  'client.employment.report.unchecked': 'Lo que esta revisión no comprueba',
  'client.employment.letter.workplace': 'Centro de trabajo',
  'client.employment.letter.regards': 'Un saludo.',
  'client.employment.letter.company.title': 'Revisión de mi contrato de trabajo',
  'client.employment.letter.company.body':
    'Te escribo por mi contrato de trabajo, que empezó el {inicio}.',
  'client.employment.letter.company.filename': 'eslojusto-carta-empresa.pdf',
  'client.employment.letter.information.title': 'Información de mi contrato por escrito',
  'client.employment.letter.information.on_request':
    'Según el {norma} (art. 3 y disposición transitoria única), puedo pedir por escrito la información de mi relación laboral y la empresa tiene 30 días hábiles para darla. Te pido por escrito la que no encuentro en mi contrato:',
  'client.employment.letter.information.short_on_request':
    'Según la disposición transitoria segunda del {norma}, puedo pedir por escrito la información de mi relación laboral y la empresa tiene 10 días hábiles para darla. Te pido por escrito la que no encuentro en mi contrato:',
  'client.employment.letter.information.before_start':
    'Según el {norma} (arts. 3 y 7.1), esta información se da por escrito antes de empezar a trabajar. Como no la encuentro en mi contrato, te la pido por escrito:',
  'client.employment.letter.information.filename': 'eslojusto-carta-informacion.pdf',
  'client.employment.letter.pay.intro':
    'He comparado mi salario con el salario mínimo interprofesional (SMI) de cada año, y en estos años queda por debajo:',
  'client.employment.letter.pay.year':
    'En {anio}, el {norma}, fija un mínimo anual de {completo} a jornada completa. Mi salario pactado es de {salario} al año: {diferencia} menos al año.',
  'client.employment.letter.pay.year_prorata':
    'En {anio}, el {norma}, fija un mínimo anual de {completo} a jornada completa, que en proporción a mi jornada es de {minimo}. Mi salario pactado es de {salario} al año: {diferencia} menos al año.',
  'client.employment.letter.pay.day':
    'En {anio}, el {norma}, fija un mínimo de {completo} por jornada legal para los contratos de hasta 120 días. Mi salario pactado es de {salario} por jornada: {diferencia} menos por jornada.',
  'client.employment.letter.pay.day_prorata':
    'En {anio}, el {norma}, fija un mínimo de {completo} por jornada legal para los contratos de hasta 120 días, que en proporción a mi jornada es de {minimo}. Mi salario pactado es de {salario} por jornada: {diferencia} menos por jornada.',
  'client.employment.letter.pay.ask': 'Te pido que se revise mi salario.',
  'client.employment.letter.points.intro':
    'También he comparado mi contrato con lo que marca la ley, y estos puntos no coinciden:',
  'client.employment.letter.points.line': '{punto}: {norma}.',
  'client.employment.letter.points.ask': 'Te pido que se revisen.',
  'client.employment.letter.certificate.title': 'Petición del certificado de contratos temporales',
  'client.employment.letter.certificate.to': 'Al servicio público de empleo',
  'client.employment.letter.certificate.company': 'Empresa de los contratos',
  'client.employment.letter.certificate.body':
    'Pido por escrito el certificado de los contratos de duración determinada o temporales que he celebrado con la empresa indicada arriba, como prevé el {cita}:',
  'client.employment.letter.certificate.filename': 'eslojusto-certificado-contratos-temporales.pdf',

  'rental.title': 'Subida del alquiler y fianza: revisa si pagas de más',
  'rental.description':
    'Comprueba si la subida, la fianza, los gastos o la agencia de tu alquiler pasan de lo que permite la ley, partida por partida y con la norma de cada una.',
  'rental.h1': 'Comprueba si tu alquiler es justo',
  'rental.lead':
    'Revisa lo que pagas o has pagado por tu alquiler de vivienda frente a lo que permite la ley: agencia, fianza y garantías, subidas, gastos y devolución de la fianza.',
  'rental.beta': 'Beta',
  'rental.beta_note':
    'Sección en pruebas. Las normas del alquiler han cambiado varias veces en 2026: cada regla dice si está en vigor, pendiente de convalidación o derogada.',
  'rental.no_js':
    'La revisión necesita JavaScript. Se hace entera en tu dispositivo y lo que escribes no sale de él.',
  'rental.reviewed': 'Revisado el {fecha}',
  'rental.app_name': 'Revisión de alquiler',

  'rental.guide.title': 'Qué permite la ley en tu alquiler',
  'rental.guide.lead':
    'Las reglas con las que la revisión compara cada partida, según la fecha de tu contrato y con la norma de cada una. Varias han cambiado en 2026: cada norma dice si está en vigor, pendiente de convalidación o derogada.',
  'rental.guide.sources': 'Fuentes',
  'rental.guide.source_lau': 'Ley de Arrendamientos Urbanos (BOE)',
  'rental.guide.source_irav': 'IRAV (INE)',
  'rental.guide.source_bde': 'Interés legal (Banco de España)',
  'rental.guide.who': 'Quién está detrás',
  'rental.guide.norms': 'Normas',
  'rental.guide.decree_live': 'el {norma}, en vigor desde el {desde} y {estado},',
  'rental.guide.decree_upcoming': 'el {norma}, que entra en vigor el {desde} y está {estado},',
  'rental.guide.decree_never':
    'El {norma} no llegó a aplicarse: el Congreso lo derogó antes de que entrara en vigor.',
  'rental.guide.decree_repealed':
    'El {norma} lo cambió {periodo}, pero el Congreso lo derogó: sigue la regla anterior.',

  'rental.guide.fees.title': 'Honorarios de la agencia',
  'rental.guide.fees.lead':
    'Los gastos de gestión inmobiliaria y de formalización del contrato van según la fecha de tu contrato:',
  'rental.guide.fees.2019':
    'Contratos firmados entre el 6 de marzo de 2019 y el 25 de mayo de 2023: son del casero cuando es una empresa (persona jurídica). Si es una persona, la ley no dice quién los paga.',
  'rental.guide.fees.2023':
    'Contratos firmados entre el 26 de mayo de 2023 y el {hasta}: son siempre del casero.',
  'rental.guide.fees.2023_open':
    'Contratos firmados desde el 26 de mayo de 2023: son siempre del casero.',
  'rental.guide.fees.2026':
    'Contratos firmados desde el {desde}: {decreto} dice que no pueden cobrarse al inquilino ni directa ni indirectamente, con ningún concepto o nombre. Cubre cualquier servicio para preparar, formalizar, gestionar, renovar o cambiar el contrato; otro servicio que no haga falta para el contrato solo puede cobrarse si lo pediste por escrito sabiendo que era opcional y su precio.',
  'rental.guide.fees.other_names':
    'Un cargo con otro nombre, como «estudio de solvencia», «reserva» o «gestión», puede ser un honorario. En un contrato anterior al {desde}, la revisión lo señala para que lo mires, sin cifra; desde esa fecha, lo cuenta como pagado de más, salvo que fuera un servicio opcional que pediste por escrito.',
  'rental.guide.fees.other_names_open':
    'Un cargo con otro nombre, como «estudio de solvencia», «reserva» o «gestión», puede ser un honorario. La revisión lo señala para que lo mires, sin cifra.',

  'rental.guide.guarantees.title': 'Fianza, garantías y pago por adelantado',
  'rental.guide.guarantees.deposit':
    'La fianza es obligatoria y, en un alquiler de vivienda, de una mensualidad de renta en metálico (art. 36.1 LAU).',
  'rental.guide.guarantees.extra':
    'Además, el contrato puede pedir otra garantía: más dinero, un aval o un seguro. En los contratos firmados desde el 6 de marzo de 2019 de hasta cinco años, o hasta siete si el casero es una empresa, esa garantía adicional no puede pasar de dos mensualidades de renta (art. 36.5 LAU).',
  'rental.guide.guarantees.advance':
    'Por adelantado, el casero no puede exigir más de una mensualidad de renta (art. 17.2 LAU).',
  'rental.guide.guarantees.insurance':
    'Además, {decreto} dice que no se puede exigir al inquilino que contrate un seguro de impago de la renta ni otra cobertura parecida.',
  'rental.guide.guarantees.money':
    'La revisión compara con esos topes el dinero que entregaste. Un aval o un seguro no es dinero entregado: los señala, sin cifra.',

  'rental.guide.update.title': 'Cómo se actualiza la renta',
  'rental.guide.update.clause':
    'En los contratos firmados desde el 6 de marzo de 2019, la renta solo se actualiza si el contrato lo pacta, y una vez al año: el día en que se cumple cada año de contrato. Si la cláusula dice que se actualiza pero no con qué índice, se usa el que fija la ley. Y la subida nunca puede pasar del tope legal de ese día (art. 18.1 LAU).',
  'rental.guide.update.notice':
    'La renta nueva se paga desde el mes siguiente a que te avisen por escrito, con el porcentaje aplicado; vale una nota en el recibo del mes anterior (art. 18.2 LAU).',
  'rental.guide.update.caps_lead':
    'El tope de cada año, según el día en que se cumple el año de contrato:',
  'rental.guide.update.indices':
    'El índice que cuenta es el último publicado ese día. Las cifras de cada mes, con el día en que las publicó el INE, están aquí:',
  'rental.guide.update.indices_link': 'IRAV e IPC de cada mes',
  'rental.guide.update.doubtful':
    'Si una subida cae en los días de un decreto que el Congreso derogó, la revisión da las dos cuentas y no la suma al total. Si depende de una norma pendiente de convalidación, da las dos y el total solo suma la más baja.',

  'rental.guide.charges.title': 'Gastos: comunidad, IBI y basura',
  'rental.guide.charges.pact':
    'El casero solo puede cobrarte los gastos generales del edificio o los servicios sin contador si lo pactasteis por escrito y con su importe anual a la fecha del contrato (art. 20.1 LAU). Los tributos, como el IBI, tienen su regla aparte, más abajo.',
  'rental.guide.charges.increase':
    'En los cinco primeros años de contrato, o siete si el casero es una empresa, esos gastos, salvo los tributos, solo pueden subir una vez al año, por acuerdo, y nunca más del doble de lo que puede subir la renta (art. 20.2 LAU, que el Real Decreto-ley 29/2026 numera como 20.3).',
  'rental.guide.charges.meters':
    'Lo que se mide con un contador propio de la vivienda, como el agua o la luz, lo pagas tú (art. 20.3 LAU, que el Real Decreto-ley 29/2026 numera como 20.4).',
  'rental.guide.charges.taxes':
    'Además, {decreto} dice que los tributos de la vivienda, como el IBI, no pueden cargarse al inquilino, salvo que sea el inquilino quien tiene que pagarlos. La revisión lo aplica a los contratos firmados desde esa fecha; en los anteriores, lo da como información.',
  'rental.guide.charges.taxes_before':
    'En los contratos firmados antes del {desde}, los tributos, como el IBI, solo podían pasarse al inquilino con un pacto por escrito y con su importe anual a la fecha del contrato (art. 20.1 LAU, en su redacción anterior).',

  'rental.guide.return.title': 'Devolución de la fianza',
  'rental.guide.return.month':
    'Cuando acaba el contrato y entregas las llaves, el casero tiene un mes para devolverte la fianza. Pasado ese mes, lo que falte por devolver genera el interés legal del dinero (art. 36.4 LAU).',
  'rental.guide.return.rate':
    'El interés legal es del {tipo} desde {desde}: lo fijó la Ley de Presupuestos Generales del Estado para 2023 y sigue mientras esos presupuestos estén prorrogados. El tipo de cada año está en la tabla del Banco de España. Como ninguna norma dice si el año cuenta 365 o 360 días, la revisión da el interés con las dos cuentas.',
  'rental.guide.return.deductions':
    'El casero puede descontar desperfectos o deudas. La revisión no valora si un descuento procede: compara lo devuelto con la fianza y los descuentos que anotes, y calcula el interés del retraso.',
  'rental.guide.return.closing':
    'Además, {decreto} prevé un documento de finalización del contrato que suscriben las dos partes; si no se hace o no recoge desperfectos, se presume, salvo prueba en contrario, que la vivienda se entregó en buen estado (art. 36.7 LAU).',

  'rental.guide.zones.title': 'Zonas tensionadas',
  'rental.guide.zones.declared':
    'Las comunidades autónomas pueden declarar zonas de mercado residencial tensionado, y el Ministerio de Vivienda publica cada declaración en el BOE. En una zona declarada, la renta de un contrato nuevo puede tener tope: la del contrato anterior o, en algunos casos, como con un gran tenedor, el precio del sistema estatal de referencia (art. 17.6 y 17.7 LAU).',
  'rental.guide.zones.rise':
    'Y en las actualizaciones hasta el 31 de diciembre de 2027, {decreto} dice que si la renta supera el límite máximo de precio que le sea aplicable según el sistema de índices de precios de referencia, no cabe ninguna subida. El decreto no dice en qué casos se aplica ese límite; la ley lo fija para algunos contratos nuevos en zonas tensionadas (art. 17.7 LAU).',
  'rental.guide.zones.unchecked':
    'La revisión no calcula estos topes: pregunta si tu vivienda está en una zona tensionada y te da el enlace al sistema estatal de referencia.',
  'rental.guide.zones.link': 'Sistema Estatal de Referencia del Precio del Alquiler (SERPAVI)',

  'rental.guide.term.title': 'Duración y prórrogas',
  'rental.guide.term.minimum':
    'Si el contrato pacta menos de cinco años, o siete si el casero es una empresa, se prorroga cada año hasta llegar a ellos, salvo que avises con 30 días de antelación de que no quieres seguir (art. 9.1 LAU).',
  'rental.guide.term.tacit':
    'Cumplido ese plazo, si nadie avisa (el casero con cuatro meses de antelación y tú con dos), el contrato sigue un año más cada vez, hasta tres años, y puedes dejarlo al acabar cualquiera de esos años avisando con un mes de antelación (art. 10.1 LAU).',
  'rental.guide.term.extension':
    'Además, {decreto} prevé, con requisitos y excepciones, una prórroga extraordinaria por años, hasta dos más, si la pides. Los principales: el contrato tiene que estar en vigor el {desde}; su prórroga obligatoria del art. 9.1, su prórroga tácita del art. 10 o su tácita reconducción tiene que acabar antes del 31 de diciembre de 2028, y tienes que estar al corriente del pago de la renta y haberlo estado cada mes durante los ocho anteriores. No se aplica si pactáis otras condiciones, un contrato nuevo o una renovación con una renta al menos un 5 % más baja, ni si el casero comunica que necesita la vivienda para sí o su familia (art. 9.3 LAU). Si cabe la prórroga de las zonas tensionadas (art. 10.3 LAU), se aplica esa.',
  'rental.guide.term.rdl28':
    'Por otro lado, {decreto} reescribe el art. 10 de la LAU, el de las prórrogas, y desde entonces deja fuera la prórroga extraordinaria del Real Decreto-ley 29/2026 cuando proceda la prórroga del nuevo art. 10.1.',
  'rental.guide.term.unchecked':
    'La revisión no comprueba prórrogas ni preavisos: te da las fechas de tu contrato como información.',

  'rental.guide.regional.title': 'Normas de tu comunidad autónoma',
  'rental.guide.regional.state':
    'La Ley de Arrendamientos Urbanos se aplica en toda España, y la revisión solo aplica las normas estatales. Tu comunidad puede tener normas propias que se suman a ellas, como las de sus zonas tensionadas.',
  'rental.guide.regional.lodging':
    'Las comunidades pueden obligar al casero a depositar la fianza en un organismo público (disposición adicional 3.ª LAU). Es una obligación del casero con la administración: no cambia lo que pagas.',

  'rental.guide.pages': 'Guías',
  'rental.page.rise.example_in_force_capped':
    'Pagas {renta} al mes y tu contrato cumple un año más el {fecha}. Con el último IRAV publicado ({irav}), el tope sin nuevo pacto es el {tope}, no el {irav}: tu renta puede pasar a {maximo} como mucho.',
  'rental.page.rise.example_in_force_open':
    'Pagas {renta} al mes y tu contrato cumple un año más el {fecha}. El tope sin nuevo pacto es el {tope} o el IRAV, el más bajo: con el último IRAV publicado ({irav}), tu renta puede pasar a {maximo} como mucho.',
  'rental.page.rise.after_in_force':
    'El Congreso convalidó el decreto (BOE del {fecha}): esta es la cuenta que se aplica, con el tope sin nuevo pacto de la disposición final 6.ª del Real Decreto-ley 29/2026.',
  'rental.page.rise.after_repealed': 'El Congreso derogó el decreto: se aplica la segunda cuenta.',
  'rental.page.decree.lead_in_force':
    'El Real Decreto-ley 29/2026 rige desde el {desde}. El Congreso lo convalidó (BOE del {fecha}), así que ya no puede decaer: solo otra norma puede cambiarlo.',
  'rental.page.decree.faq_still_question': '¿Puede caer todavía?',
  'rental.page.decree.faq_still_answer':
    'No. El Congreso lo convalidó (BOE del {fecha}); desde entonces solo otra norma puede cambiarlo.',
  'rental.page.decree.rise':
    '{decreto} dice que, hasta el 31 de diciembre de 2027 y sin un nuevo pacto entre las partes, la renta no puede subir más del 2 % (disposición final 6.ª), y que el IRAV rige en todos los contratos (art. 4.Dos).',
  'rental.page.decree.zones':
    '{decreto} dice que, hasta el 31 de diciembre de 2027, si la renta supera el límite máximo de precio que le sea aplicable según el sistema de índices de precios de referencia, no cabe ninguna subida. El decreto no dice en qué casos se aplica ese límite; la ley lo fija para algunos contratos nuevos en zonas tensionadas (art. 17.7 LAU).',
  'rental.page.decree.fees':
    '{decreto} dice que, en los contratos firmados desde el {desde}, los gastos de gestión inmobiliaria y de formalización del contrato no pueden cobrarse al inquilino ni directa ni indirectamente, con ningún concepto o nombre (art. 20.2 LAU).',
  'rental.page.decree.insurance':
    '{decreto} dice que no se puede exigir al inquilino que contrate un seguro de impago de la renta ni otra cobertura parecida (art. 36.5 LAU).',
  'rental.page.decree.taxes':
    '{decreto} dice que los tributos de la vivienda, como el IBI, no pueden cargarse al inquilino, salvo que sea el inquilino quien tiene que pagarlos (art. 20.1 LAU). La revisión lo aplica a los contratos firmados desde esa fecha; en los anteriores, lo da como información.',
  'rental.page.decree.closing':
    '{decreto} prevé un documento de finalización del contrato que suscriben las dos partes; si no se hace o no recoge desperfectos, se presume, salvo prueba en contrario, que la vivienda se entregó en buen estado (art. 36.7 LAU).',
  'rental.page.charges.community':
    '{decreto} dice que, en los edificios que no están en propiedad horizontal, no se pueden imputar los gastos de comunidad al inquilino (art. 20.1 LAU).',
  'rental.guide.faq': 'Preguntas frecuentes',
  'rental.faq.agency_fees': '¿Me pueden cobrar honorarios de agencia?',
  'rental.faq.agency_fees_answer':
    'Depende de cuándo se firmó tu contrato. Desde el 26 de mayo de 2023, los gastos de gestión inmobiliaria y de formalización del contrato son del casero (art. 20.1 LAU, en su redacción anterior al Real Decreto-ley 29/2026). Entre el 6 de marzo de 2019 y el 25 de mayo de 2023, lo eran cuando el casero era una empresa. {decreto}',
  'rental.faq.agency_fees_decree':
    'Además, {decreto} dice que, en los contratos firmados desde entonces, no pueden cobrarse al inquilino con ningún concepto o nombre.',
  'rental.faq.rent_rise': '¿Cuánto me pueden subir el alquiler este año?',
  'rental.faq.rent_rise_answer':
    'Solo lo que pacte tu contrato, una vez al año y sin pasar del tope legal del día en que se cumple el año de contrato (art. 18.1 LAU). {decreto} La tabla de esta página da el tope de cada año.',
  'rental.faq.rent_rise_decree':
    'Hasta el 31 de diciembre de 2027, según {decreto} el tope sin un nuevo pacto es el IRAV, y como mucho un 2 %.',
  'rental.faq.irav': '¿Qué es el IRAV?',
  'rental.faq.deposit': '¿Cuánta fianza me pueden pedir?',
  'rental.faq.deposit_answer':
    'Una mensualidad de renta en metálico (art. 36.1 LAU). Aparte, el contrato puede pedir una garantía adicional: en los contratos firmados desde el 6 de marzo de 2019 de hasta cinco años, o siete si el casero es una empresa, no más de dos mensualidades (art. 36.5 LAU). Y por adelantado, no más de una mensualidad (art. 17.2 LAU).',
  'rental.faq.deposit_return': '¿Cuándo me tienen que devolver la fianza?',
  'rental.faq.deposit_return_answer':
    'Pasado un mes desde que entregas las llaves, lo que falte por devolver genera el interés legal del dinero (art. 36.4 LAU). El casero puede descontar desperfectos o deudas; la revisión no valora si un descuento procede, pero sí calcula el interés del retraso.',
  'rental.faq.pending_norms': '¿Qué pasa con las normas pendientes de convalidación?',
  'rental.faq.pending_norms_answer':
    'Un real decreto-ley rige desde que entra en vigor, pero el Congreso tiene que convalidarlo en los 30 días siguientes a su promulgación; si no lo hace, queda derogado. {pendientes} Cuando un resultado depende de una norma pendiente, la revisión da las dos cuentas y el total solo suma la más baja. {derogados}',
  'rental.faq.pending_norms_list': 'A {fecha} están pendientes de convalidación {lista}.',
  'rental.faq.pending_norms_none': 'A {fecha} no hay ninguna pendiente.',
  'rental.faq.pending_norms_item_live': 'el {norma}, en vigor desde el {desde}',
  'rental.faq.pending_norms_item_upcoming': 'el {norma}, que entra en vigor el {desde}',
  'rental.faq.pending_norms_and': '{a}, y {b}',
  'rental.faq.pending_norms_never_and': '{a} y el {b}',
  'rental.faq.pending_norms_never':
    'El Congreso derogó el {lista} antes de que entrara en vigor, así que no llegó a aplicarse.',
  'rental.faq.pending_norms_repealed':
    'Si una subida cae en los días de un decreto que el Congreso derogó, la revisión da las dos cuentas y no la suma al total. Los derogados: {lista}.',
  'rental.faq.documents': '¿Qué pasa con mis documentos?',
  'rental.faq.documents_answer':
    'Si subes tu contrato y los demás papeles del alquiler, se envían cifrados a un servidor de Amazon Web Services en España, que se los pasa a un modelo de IA (Claude, de Anthropic, a través de Amazon Bedrock) dentro de la Unión Europea. El modelo indica qué es cada página y copia solo los datos que necesita el formulario. Tiene orden de no copiar nombres de personas, DNI, NIE, cuentas bancarias, teléfonos ni correos, y el servidor descarta cualquier texto copiado que aún lleve un DNI, una cuenta, un correo o un teléfono. No se guarda nada: el documento se procesa en memoria y se descarta. Si prefieres no subir nada, puedes escribir los datos y nada sale de tu dispositivo.',
  'rental.faq.pass': '¿Qué incluye el pase de 4,99 €?',
  'rental.faq.pass_answer':
    'El pase vale para cualquier revisión durante 7 días, también la del finiquito, y solo en el navegador con el que pagas. En la del alquiler te enseña el cálculo paso a paso de cada partida y te deja descargar el informe en PDF y, si tu revisión tiene cifras para ellas, las cartas sobre la fianza y las subidas. En esos días puedes rehacer o corregir tu revisión y leer hasta 15 paquetes de documentos sin pagar otra vez. No guardamos tu revisión en ningún sitio: en otro dispositivo, en una ventana privada o si borras los datos de navegación, el pase se pierde.',

  'rental.form_aria': 'Revisión del alquiler',
  'rental.tab.contrato': 'Contrato',
  'rental.tab.entrada': 'Entrada',
  'rental.tab.renta': 'Renta',
  'rental.tab.gastos': 'Gastos',
  'rental.tab.salida': 'Salida',
  'rental.tab.resultado': 'Resultado',

  'rental.choose': 'Elige uno',

  'rental.contract.question': 'Tu contrato',
  'rental.contract.help':
    'Esta revisión es para contratos de alquiler de vivienda habitual. Con estas respuestas sabrás si el tuyo entra.',
  'rental.contract.type': '¿Qué tipo de contrato es?',
  'rental.contract_type.main_home': 'Vivienda habitual',
  'rental.contract_type.main_home_hint': 'Vives en ella de forma permanente.',
  'rental.contract_type.seasonal': 'De temporada',
  'rental.contract_type.seasonal_hint':
    'Para una temporada: estudios, un trabajo temporal o vacaciones.',
  'rental.contract_type.room': 'Por habitaciones',
  'rental.contract_type.room_hint': 'Alquilas una habitación, no la vivienda entera.',
  'rental.contract_type.other_use': 'Otro uso',
  'rental.contract_type.other_use_hint': 'Un local, una oficina, un garaje o un trastero.',
  'rental.contract_type.protected': 'Vivienda protegida',
  'rental.contract_type.protected_hint': 'Una vivienda de protección oficial.',
  'rental.contract_type.old_rent': 'Renta antigua',
  'rental.contract_type.old_rent_hint': 'Un contrato anterior al 9 de mayo de 1985.',
  'rental.dates.question': 'Las fechas del contrato',
  'rental.contract.signed': 'Fecha del contrato',
  'rental.contract.signed_hint': 'El día en que se firmó el contrato.',
  'rental.contract.start': 'Fecha de entrada',
  'rental.contract.start_hint': 'El día desde el que cuenta el contrato: marca cada aniversario.',

  'rental.landlord.question': 'Tu casero',
  'rental.landlord.type': '¿Quién te alquila la vivienda?',
  'rental.landlord.type_hint':
    'Lo dice el contrato: el nombre de una persona o el de una sociedad (S.L., S.A.).',
  'rental.large.question': 'Gran tenedor',
  'rental.landlord.large': '¿Tu casero es gran tenedor?',
  'rental.landlord.large_hint':
    'Es gran tenedor quien tiene más de diez inmuebles urbanos de uso residencial o más de 1.500 m² de uso residencial, sin contar garajes ni trasteros (art. 3.k de la Ley 12/2023); en una zona tensionada, la comunidad autónoma puede bajarlo a cinco o más inmuebles. Desde el 08-10-2026, el Real Decreto-ley 29/2026, {estado}, añade que se acredita con una certificación del Registro de la Propiedad y que cada unidad de uso residencial de un edificio cuenta como un inmueble, aunque no haya división horizontal inscrita. Ser una empresa no basta: una sociedad con pocos pisos no lo es.',
  'rental.home.question': 'Dónde está la vivienda',
  'rental.landlord.region': 'Comunidad autónoma',
  'rental.landlord.region_hint': 'Donde está la vivienda.',
  'rental.landlord.region_choose': 'Elige una',
  'rental.landlord.stressed': '¿Está la vivienda en una zona tensionada?',
  'rental.landlord.stressed_hint':
    'Una zona declarada de mercado residencial tensionado. Si no lo sabes, el resultado te dice dónde mirarlo.',

  'rental.entry.question': 'Lo que pagaste al entrar',
  'rental.entry.help':
    'La fianza, otras garantías y lo que te cobraron la agencia o el casero al empezar. Si no tienes un dato, déjalo en blanco.',
  'rental.entry.deposit': 'Fianza',
  'rental.entry.deposit_hint': 'En euros.',
  'rental.entry.advance': 'Mensualidades por adelantado',
  'rental.entry.advance_hint': 'Las que pagaste al entrar, contando la del primer mes.',
  'rental.guarantees.question': 'Otras garantías',
  'rental.entry.guarantees': '¿Diste otras garantías además de la fianza?',
  'rental.entry.guarantees_hint':
    'Un depósito o garantía en dinero, un aval bancario o un seguro de impago.',
  'rental.entry.guarantees_yes': 'Sí, añadirlas',
  'rental.entry.guarantees_add': 'Añadir garantía',
  'rental.entry.guarantee_kind': 'Tipo',
  'rental.entry.guarantee_amount': 'Importe',
  'rental.entry.guarantee_amount_hint':
    'Si es un aval o un seguro y no lo sabes, déjalo en blanco.',
  'rental.fees.question': 'Otros pagos al entrar',
  'rental.entry.fees': '¿Pagaste a la agencia o al casero algo más al entrar?',
  'rental.entry.fees_hint':
    'Honorarios, formalización del contrato, estudio de solvencia, reserva o gestión.',
  'rental.entry.fees_yes': 'Sí, añadir pagos',
  'rental.entry.fees_add': 'Añadir pago',
  'rental.entry.fee_kind': 'Concepto',
  'rental.entry.fee_amount': 'Importe',
  'rental.entry.fee_later': '¿Te lo descontaron después de la renta o de la fianza?',
  'rental.entry.fee_requested': '¿Pediste ese servicio por escrito?',

  'rental.rent.question': 'La renta',
  'rental.rent.initial': 'Renta al empezar',
  'rental.rent.initial_hint': 'La que fija el contrato, en euros al mes.',
  'rental.rent.months': 'Duración pactada, en meses',
  'rental.rent.months_hint': 'Un año son 12 meses; cinco años, 60.',
  'rental.clause.question': 'La actualización de la renta',
  'rental.rent.clause': '¿Qué dice el contrato sobre actualizar la renta?',
  'rental.rent.clause_help':
    'Búscalo en la cláusula de «actualización» o de «revisión» de la renta: suele nombrar el IRAV, el IPC o un porcentaje.',
  'rental.clause.none': 'Nada: no prevé actualizarla',
  'rental.clause.irav': 'El IRAV',
  'rental.clause.ipc': 'El IPC',
  'rental.clause.igc': 'El índice de garantía de competitividad (IGC)',
  'rental.clause.unspecified_index': 'Que se actualiza, sin nombrar el índice',
  'rental.clause.fixed_percent': 'Un porcentaje fijo',
  'rental.clause.other': 'Otra fórmula',
  'rental.rent.percent': 'Porcentaje al año',
  'rental.rent.percent_hint': 'El que dice el contrato, por ejemplo 3.',

  'rental.updates.question': 'Las subidas',
  'rental.updates.help':
    'Una fila por cada subida de la renta, con lo que pagabas antes y lo que pagas después.',
  'rental.updates.none': 'No ha habido subidas',
  'rental.updates.yes': 'Sí, añadirlas',
  'rental.updates.add': 'Añadir subida',
  'rental.updates.year': 'Año de la subida',
  'rental.updates.year_hint': 'El del aniversario del contrato en que subió.',
  'rental.updates.previous': 'Renta antes',
  'rental.updates.new': 'Renta después',
  'rental.updates.charged_from': 'Primer recibo con la renta nueva',
  'rental.updates.charged_from_hint': 'Vale cualquier día de ese mes.',
  'rental.updates.notice': '¿Cómo te avisaron?',
  'rental.notice.letter': 'Carta',
  'rental.notice.burofax': 'Burofax',
  'rental.notice.receipt_note': 'Nota en el recibo',
  'rental.notice.annex': 'Anexo al contrato',
  'rental.notice.email': 'Correo electrónico',
  'rental.notice.messaging': 'Mensaje (WhatsApp, SMS…)',
  'rental.notice.verbal': 'De palabra',
  'rental.notice.none': 'No me avisaron',
  'rental.updates.notice_on': 'Fecha del aviso',
  'rental.updates.agreed': '¿Aceptaste esa subida?',
  'rental.updates.agreed_written': 'Sí, por escrito',
  'rental.updates.agreed_verbal': 'Sí, de palabra',

  'rental.charges.question': 'Los gastos',
  'rental.charges.help':
    'Gastos que te pasa el casero aparte de la renta: comunidad, IBI o basuras. Los suministros con contador (luz, agua, gas) son tuyos y no se revisan.',
  'rental.charges.ask': '¿Te cobran gastos aparte de la renta?',
  'rental.charges.yes': 'Sí, añadirlos',
  'rental.charges.rows_hint': 'Una fila por concepto y año.',
  'rental.charges.add': 'Añadir gasto',
  'rental.charges.same_concept': 'Lo que dice el contrato de este concepto va en su primera fila.',
  'rental.charges.kind': 'Concepto',
  'rental.charges.in_contract': '¿Lo pone el contrato?',
  'rental.charges.agreed': 'Importe al año que fija el contrato',
  'rental.charges.agreed_hint': 'Déjalo en blanco si el contrato no da una cifra.',
  'rental.charges.year': 'Año',
  'rental.charges.amount': 'Importe de los gastos de ese año (el año al que corresponden)',

  'rental.moveout.question': 'La salida',
  'rental.moveout.ask': '¿Has dejado ya la vivienda?',
  'rental.moveout.keys': 'Día en que devolviste las llaves',
  'rental.deposit.question': 'La devolución de la fianza',
  'rental.moveout.returns': 'Lo que te han devuelto de la fianza',
  'rental.moveout.returns_hint': 'Una fila por cada pago; si no te han devuelto nada, ninguna.',
  'rental.moveout.returns_add': 'Añadir devolución',
  'rental.moveout.return_on': 'Fecha',
  'rental.moveout.return_amount': 'Importe',
  'rental.moveout.deductions': 'Lo que te han descontado',
  'rental.moveout.deductions_add': 'Añadir descuento',
  'rental.moveout.deduction_kind': 'Motivo',
  'rental.moveout.deduction_amount': 'Importe',
  'rental.deduction.damage': 'Desperfectos',
  'rental.deduction.cleaning': 'Limpieza',
  'rental.deduction.unpaid_rent': 'Renta pendiente',
  'rental.deduction.unpaid_bills': 'Recibos pendientes',
  'rental.deduction.wear': 'Desgaste',
  'rental.deduction.other': 'Otro',

  'rental.result.title': 'Resultado',
  'rental.result.out_of_scope': 'Fuera de esta revisión',
  'rental.result.summary': 'Resumen',
  'rental.result.information': 'Para que lo sepas',
  'rental.result.unchecked': 'Lo que esta revisión no mira',
  'rental.result.rules': 'Normas',
  'rental.result.how': 'Cómo se calcula',
  'rental.result.sources': 'Fuentes',
  'rental.result.restart': 'Empezar de nuevo',

  'client.rental.answer.yes': 'Sí',
  'client.rental.answer.no': 'No',
  'client.rental.answer.unknown': 'No lo sé',
  'client.rental.landlord.person': 'Una persona',
  'client.rental.landlord.company': 'Una empresa',
  'client.rental.guarantee.cash': 'Dinero',
  'client.rental.guarantee.bank_guarantee': 'Aval bancario',
  'client.rental.guarantee.insurance': 'Seguro de impago',
  'client.rental.guarantee.other': 'Otra',
  'client.rental.fee.agency_fee': 'Honorarios de agencia',
  'client.rental.fee.formalisation': 'Formalización del contrato',
  'client.rental.fee.solvency_check': 'Estudio de solvencia',
  'client.rental.fee.reservation': 'Reserva',
  'client.rental.fee.management': 'Gestión',
  'client.rental.fee.other': 'Otro concepto',
  'client.rental.charge.community': 'Comunidad',
  'client.rental.charge.property_tax': 'IBI',
  'client.rental.charge.waste': 'Basuras',
  'client.rental.charge.other': 'Otro gasto',
  'client.rental.region.AN': 'Andalucía',
  'client.rental.region.AR': 'Aragón',
  'client.rental.region.AS': 'Principado de Asturias',
  'client.rental.region.IB': 'Illes Balears',
  'client.rental.region.CN': 'Canarias',
  'client.rental.region.CB': 'Cantabria',
  'client.rental.region.CL': 'Castilla y León',
  'client.rental.region.CM': 'Castilla-La Mancha',
  'client.rental.region.CT': 'Cataluña',
  'client.rental.region.VC': 'Comunitat Valenciana',
  'client.rental.region.EX': 'Extremadura',
  'client.rental.region.GA': 'Galicia',
  'client.rental.region.MD': 'Comunidad de Madrid',
  'client.rental.region.MC': 'Región de Murcia',
  'client.rental.region.NC': 'Comunidad Foral de Navarra',
  'client.rental.region.PV': 'País Vasco',
  'client.rental.region.RI': 'La Rioja',
  'client.rental.region.CE': 'Ceuta',
  'client.rental.region.ML': 'Melilla',

  'client.rental.rows.guarantees': 'Garantía {n}',
  'client.rental.rows.guarantees_remove': 'Quitar la garantía {n}',
  'client.rental.rows.fees': 'Pago {n}',
  'client.rental.rows.fees_remove': 'Quitar el pago {n}',
  'client.rental.rows.updates': 'Subida {n}',
  'client.rental.rows.updates_remove': 'Quitar la subida {n}',
  'client.rental.rows.charges': 'Gasto {n}',
  'client.rental.rows.charges_remove': 'Quitar el gasto {n}',
  'client.rental.rows.returns': 'Devolución {n}',
  'client.rental.rows.returns_remove': 'Quitar la devolución {n}',
  'client.rental.rows.deductions': 'Descuento {n}',
  'client.rental.rows.deductions_remove': 'Quitar el descuento {n}',
  'client.rental.rows.remove': 'Quitar',

  'client.rental.error.missing_value': 'Falta este dato',
  'client.rental.error.missing_choice': 'Elige una respuesta',
  'client.rental.error.invalid_date': 'La fecha no es válida',
  'client.rental.error.invalid_amount': 'No se entiende la cifra: escríbela como 1.234,56',
  'client.rental.error.invalid_number': 'Escribe un número entero',
  'client.rental.error.signed_in_future': 'La fecha del contrato es posterior a hoy',
  'client.rental.error.start_too_early':
    'La fecha de entrada es más de un año anterior a la del contrato',
  'client.rental.error.amount_out_of_range':
    'Escribe una cifra mayor que cero y de hasta un millón',
  'client.rental.error.months_out_of_range': 'El número de meses no es válido',
  'client.rental.error.percent_out_of_range': 'Escribe un porcentaje entre 0 y 100',
  'client.rental.error.percent_missing': 'Falta el porcentaje',
  'client.rental.error.unknown_region': 'Elige una comunidad autónoma',
  'client.rental.error.not_an_anniversary':
    'Ese año no hay aniversario del contrato: tiene que ser posterior al año de entrada',
  'client.rental.error.effective_outside_year':
    'El primer recibo con la renta nueva no cae en el año de esa subida',
  'client.rental.error.update_in_future': 'Esa subida es posterior a hoy',
  'client.rental.error.update_repeated': 'Esta subida ya está en otra fila',
  'client.rental.error.charged_before_start':
    'El primer recibo con la renta nueva es anterior a la fecha de entrada',
  'client.rental.error.notice_date_missing': 'Falta la fecha del aviso',
  'client.rental.error.notice_in_future': 'La fecha del aviso es posterior a hoy',
  'client.rental.error.year_out_of_range': 'El año no encaja con las fechas del contrato',
  'client.rental.error.keys_before_start': 'La entrega de llaves es anterior a la fecha de entrada',
  'client.rental.error.keys_in_future': 'La entrega de llaves es posterior a hoy',
  'client.rental.error.return_before_keys': 'La devolución es anterior a la entrega de llaves',
  'client.rental.error.return_in_future': 'La devolución es posterior a hoy',

  'client.rental.result.lead': 'Cada partida, con lo que dice la ley y la norma en que se apoya.',
  'client.rental.documents.mark_derived': 'Sale de lo leído en tus documentos · confianza {nivel}',
  'client.rental.documents.receipt_sums':
    'Los gastos de cada año suman solo los recibos leídos: si falta alguno, corrige la cifra en la hoja de gastos.',
  'client.rental.documents.receipt_other_lines':
    'Los recibos traen otros importes, como suministros, que no se pasan a la hoja de gastos: si alguno es un gasto de la vivienda, añádelo tú.',
  'client.rental.documents.receipt_duplicate':
    'Hay recibos del mismo mes que no dicen lo mismo: se ha usado uno de ellos. Compara las cifras de ese mes con tus recibos.',
  'client.rental.documents.gap_unclear':
    'Entre el recibo de {desde} ({antes}) y el de {hasta} ({despues}) la renta cambió, pero en medio hubo más de un aniversario, así que pudo subir más de una vez. No se ha pasado a la hoja de subidas: sube los recibos o avisos de esos meses, o añade tú cada subida.',
  'client.rental.documents.decrease':
    'Tus documentos muestran que la renta bajó en algún momento. Una bajada no es una subida, así que no se pasa a la hoja de subidas.',
  'client.rental.documents.check.return_before_keys':
    'La devolución leída es anterior a la entrega de llaves: revisa las dos fechas.',
  'client.rental.documents.check.receipt_parts_do_not_sum':
    'Las partes de algún recibo no suman su total: revisa las cifras de los recibos.',
  'client.rental.documents.check.invoice_total_mismatch':
    'La base y el IVA de alguna factura no suman su total: revisa el importe en la hoja de entrada.',
  'client.rental.documents.check.notice_rent_mismatch':
    'En algún aviso, la renta nueva no sale de aplicar el porcentaje a la anterior: revisa las cifras de la subida.',
  'client.rental.documents.check.start_long_before_signing':
    'La fecha de entrada leída es muy anterior a la del contrato: revisa las dos.',
  'client.rental.documents.rows_cut':
    'Se ha leído más de lo que cabe en alguna lista: compara sus filas con tus documentos y completa lo que falte.',
  'client.rental.documents.quote.updateClause': 'Lo que dice tu contrato sobre actualizar la renta',
  'client.rental.documents.quote.hasFees':
    'Lo que dice tu contrato sobre honorarios y gastos de gestión',
  'client.rental.documents.quote.hasCharges':
    'Lo que dice tu contrato sobre gastos aparte de la renta',
  'client.rental.documents.quote_note':
    'Copiado tal cual del documento: compáralo con lo que marcas aquí.',
  'client.rental.documents.error.pass_invalid':
    'Tu pase ya no sirve para leer documentos en este navegador; el detalle sigue disponible hasta que caduque. Prueba otra vez con una lectura gratis o rellena a mano.',
  'client.rental.documents.error.pass_exhausted':
    'Ya has usado las 15 lecturas de tu pase. Puedes rellenar a mano; el detalle sigue disponible.',
  'client.rental.documents.pass.issued':
    'Pago recibido. Ya puedes ver el detalle de cada partida y descargar el informe.',
  'client.rental.documents.pass.lost':
    'Hemos vuelto del pago, pero la revisión no se ha podido recuperar. Repítela y verás el detalle y las descargas.',
  'client.rental.report.title': 'Revisión de tu alquiler',
  'client.rental.report.intro':
    'Este informe compara lo que pagas o has pagado por tu alquiler con lo que permite la ley, partida por partida, con los datos que confirmaste en la revisión. Donde el resultado depende de una duda, da las dos cuentas. Informa sobre la ley y no es asesoramiento jurídico.',
  'client.rental.report.footer':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Normas e índices según su estado el {fecha}.',
  'client.rental.report.filename': 'eslojusto-informe-alquiler.pdf',
  'client.rental.report.your_data': 'Tus datos',
  'client.rental.report.signed': 'Fecha del contrato',
  'client.rental.report.start': 'Fecha de entrada',
  'client.rental.report.landlord': 'Casero',
  'client.rental.report.large_landlord': '¿Gran tenedor?',
  'client.rental.report.region': 'Comunidad autónoma',
  'client.rental.report.stressed_zone': '¿Zona tensionada?',
  'client.rental.report.agreed_months': 'Duración pactada',
  'client.rental.report.months': '{meses} meses',
  'client.rental.report.initial_rent': 'Renta al empezar',
  'client.rental.report.clause': 'Actualización de la renta',
  'client.rental.report.clause.none': 'El contrato no dice nada',
  'client.rental.report.clause.ipc': 'El IPC',
  'client.rental.report.clause.irav': 'El IRAV',
  'client.rental.report.clause.igc': 'El IGC',
  'client.rental.report.clause.fixed_percent': 'Un {tasa} fijo al año',
  'client.rental.report.clause.unspecified_index': 'Un índice sin decir cuál',
  'client.rental.report.clause.other': 'Otra fórmula',
  'client.rental.report.deposit': 'Fianza',
  'client.rental.report.advance': 'Mensualidades por adelantado',
  'client.rental.report.keys': 'Llaves devueltas el',
  'client.rental.report.no_figure': 'Sin dato',
  'client.rental.report.summary': 'Resumen',
  'client.rental.report.items': 'Partida por partida',
  'client.rental.report.how': 'Cómo se calcula',
  'client.rental.report.indices': 'Índices usados, con su mes y su publicación',
  'client.rental.report.norms': 'Las normas y su estado',
  'client.rental.report.information': 'Para que lo tengas en cuenta',
  'client.rental.report.unchecked': 'Lo que esta revisión no comprueba',
  'client.rental.letter.landlord': 'Casero',
  'client.rental.letter.address': 'Vivienda',
  'client.rental.letter.iban': 'Cuenta (IBAN)',
  'client.rental.letter.regards': 'Un saludo.',
  'client.rental.letter.deposit.title': 'Devolución de la fianza',
  'client.rental.letter.deposit.body':
    'Te escribo por nuestro contrato de alquiler de esta vivienda, con fecha {contrato}. Te devolví las llaves el {llaves} y de la fianza queda por devolver {pendiente}.',
  'client.rental.letter.deposit.interest_rule':
    'Como referencia, el art. 36.4 LAU prevé interés legal pasado un mes desde la entrega de las llaves.',
  'client.rental.letter.deposit.interest': 'Hasta el {fecha}, ese interés suma {importe}.',
  'client.rental.letter.deposit.account': 'Te pido que me devuelvas lo pendiente en esta cuenta:',
  'client.rental.letter.deposit.body_late':
    'Te escribo por nuestro contrato de alquiler de esta vivienda, con fecha {contrato}. Te devolví las llaves el {llaves} y me devolviste la fianza el {devuelta}, pasado el mes que prevé el art. 36.4 LAU; los intereses legales de ese retraso son {importe}.',
  'client.rental.letter.deposit.account_interest':
    'Te pido que me ingreses esos intereses en esta cuenta:',
  'client.rental.letter.lowest': 'Esta cifra es la más baja de las cuentas posibles.',
  'client.rental.letter.deposit.filename': 'eslojusto-carta-fianza.pdf',
  'client.rental.letter.rent.title': 'Revisión de la renta',
  'client.rental.letter.rent.body':
    'Te escribo por nuestro contrato de alquiler de esta vivienda, con fecha {contrato}. He comparado las subidas de la renta con lo que permite el art. 18 de la Ley de Arrendamientos Urbanos y el tope legal de cada año, y en estas la renta que resulta es más baja que la que pago:',
  'client.rental.letter.rent.rise': 'Subida del {aniversario}',
  'client.rental.letter.rent.index': 'el {indice} de {mes}, {tasa}',
  'client.rental.letter.rent.index_flash': 'el {indice} adelantado de {mes}, {tasa}',
  'client.rental.letter.rent.fixed': 'el {tasa} fijo del contrato',
  'client.rental.letter.rent.cap_fixed': 'el tope del {tasa} de ese año, según {norma}',
  'client.rental.letter.rent.cap_index': 'el tope de ese año, {indice}, según {norma}',
  'client.rental.letter.rent.line':
    '{subida}: con {criterio}, la renta que resulta según el art. 18 LAU es {renta} al mes; pago {pagada}, {diferencia} más cada mes.',
  'client.rental.letter.rent.line_no_rate':
    '{subida}: la renta que resulta según el art. 18 LAU es {renta} al mes; pago {pagada}, {diferencia} más cada mes.',
  'client.rental.letter.rent.cap': 'Tope legal de ese año: {norma}.',
  'client.rental.letter.rent.pending':
    'Esta cifra es la más baja de las dos cuentas posibles, porque una norma de la que depende está pendiente de convalidación por el Congreso: {normas}.',
  'client.rental.letter.rent.ask': 'Por eso te pido que revises el importe.',
  'client.rental.letter.rent.filename': 'eslojusto-carta-renta.pdf',
  'client.rental.result.lead_locked':
    'Cada partida con su resultado redondeado y la norma en que se apoya.',
  'client.rental.result.lead_unnamed':
    'Lo que sale en total, redondeado. Qué partidas son, con su cálculo y la norma en que se apoya, va con el pase.',
  'client.rental.result.lead_out_of_scope':
    'Con lo que has contestado, esta revisión no calcula nada.',
  'client.rental.out_of_scope.status': 'Esta revisión no cubre tu tipo de contrato',
  'client.rental.out_of_scope.before_2019_status': 'Esta revisión no cubre tu contrato',
  'client.rental.out_of_scope.before_2019':
    'Esta versión no revisa contratos firmados antes del 6 de marzo de 2019: siguen otras reglas para actualizar la renta.',
  'client.rental.out_of_scope.seasonal':
    'Esta revisión aún no cubre los contratos de temporada. En los firmados desde el 8 de octubre de 2026, el Real Decreto-ley 29/2026, {estado}, trata como de vivienda habitual el contrato temporal que no recoge una causa de temporalidad real y acreditable. Los firmados antes siguen con las reglas de entonces hasta que acaba el plazo pactado (disposición transitoria 8.ª de la Ley de Arrendamientos Urbanos).',
  'client.rental.out_of_scope.room':
    'Esta revisión aún no cubre los alquileres por habitaciones. El Real Decreto-ley 29/2026, en vigor desde el 8 de octubre de 2026 y {estado}, los incluye en el alquiler de vivienda, habitual o temporal según la necesidad que cubran.',
  'client.rental.out_of_scope.other_use':
    'Un contrato para un uso distinto del de vivienda tiene sus propias reglas.',
  'client.rental.out_of_scope.protected':
    'Una vivienda protegida tiene su renta máxima y sus reglas propias.',
  'client.rental.out_of_scope.old_rent': 'Un contrato de renta antigua sigue otras reglas.',

  'client.rental.headline.found': 'Hay partidas por encima de lo que permite la ley.',
  'client.rental.headline.only_doubtful':
    'Nada seguro por encima de la ley: lo que sale depende de dudas que esta revisión no puede resolver.',
  'client.rental.headline.to_review':
    'Con los datos que has metido no sale ninguna cifra por encima de la ley, pero hay partidas en «Para revisar».',
  'client.rental.headline.nothing_found':
    'Con los datos que has metido, nada sale por encima de lo que permite la ley.',
  'client.rental.headline.nothing_entered':
    'No has metido datos que se puedan comparar con la ley.',
  'client.rental.total.paidOver': 'Pagas o has pagado de más al menos {importe}.',
  'client.rental.total.paidOver_up_to':
    'Pagas o has pagado de más al menos {importe}, y hasta {maximo} según se resuelvan las dudas.',
  'client.rental.total.paidOver_doubtful':
    'Según se resuelvan las dudas, podrías haber pagado de más hasta {maximo}.',
  'client.rental.total.owed': 'Te deben al menos {importe}.',
  'client.rental.total.owed_up_to':
    'Te deben al menos {importe}, y hasta {maximo} según se resuelvan las dudas.',
  'client.rental.total.owed_doubtful':
    'Según se resuelvan las dudas, podrían deberte hasta {maximo}.',
  'client.rental.total.overCap': 'Por encima del tope legal, al menos {importe}.',
  'client.rental.total.overCap_up_to':
    'Por encima del tope legal, al menos {importe}, y hasta {maximo} según se resuelvan las dudas.',
  'client.rental.total.overCap_doubtful':
    'Según se resuelvan las dudas, podría haber hasta {maximo} por encima del tope legal.',

  'client.rental.item.fee': 'Pago al entrar: {concepto}',
  'client.rental.item.guarantees': 'Fianza y garantías en dinero',
  'client.rental.item.guarantee': 'Garantía: {tipo}',
  'client.rental.item.advance': 'Pago por adelantado',
  'client.rental.item.rent_update': 'Subida del {fecha}',
  'client.rental.item.charge_year': '{concepto} de {ejercicio}',
  'client.rental.item.deposit_return': 'Devolución de la fianza',
  'client.rental.item.deposit_interest': 'Intereses por el retraso',
  'client.rental.item.rules': 'Normas de esta partida',

  'client.rental.status.paid_over': 'Pagas de más: {importe}',
  'client.rental.status.paid_over_little': 'Pagas de más: menos de 10 €',
  'client.rental.status.owed': 'Te deben {importe}',
  'client.rental.status.owed_little': 'Te deben menos de 10 €',
  'client.rental.status.over_cap': 'Por encima del tope: {importe}',
  'client.rental.status.over_cap_little': 'Por encima del tope: menos de 10 €',
  'client.rental.status.over_cap_no_amount': 'Por encima del tope',
  'client.rental.status.within_limit': 'Dentro del límite',
  'client.rental.status.not_checkable': 'No se puede comprobar',
  'client.rental.status.not_applicable_to_date': 'No aplica a la fecha de tu contrato',
  'client.rental.status.not_entered': 'No lo has metido',
  'client.rental.status.review_it': 'Para revisar',
  'client.rental.status.not_yet_due': 'Aún en plazo',
  'client.rental.status.depends': 'Depende',
  'client.rental.reading.paid_over': 'pagas de más',
  'client.rental.reading.owed': 'te deben',
  'client.rental.reading.over_cap': 'por encima del tope',
  'client.rental.reading.within_limit': 'dentro del límite',
  'client.rental.reading.not_checkable': 'no se puede comprobar',
  'client.rental.reading.not_applicable_to_date': 'no aplica a tu fecha',
  'client.rental.reading.not_entered': 'sin dato',
  'client.rental.reading.review_it': 'para revisar',
  'client.rental.reading.not_yet_due': 'aún en plazo',
  'client.rental.about': 'unos {importe}',
  'client.rental.reading_amount.paid_over': 'pagas de más {importe}',
  'client.rental.reading_amount.owed': 'te deben {importe}',
  'client.rental.reading_amount.over_cap': 'por encima del tope en {importe}',
  'client.rental.depends': 'Depende de {motivo}: entre {minimo} y {maximo}',
  'client.rental.depends_status': 'Depende de {motivo}: {una} o {otra}',
  'client.rental.reason.pending_validation':
    'si el Congreso convalida una norma aún pendiente de convalidación',
  'client.rental.reason.repealed_window': 'cómo se lea una norma que ya está derogada',
  'client.rental.reason.large_landlord_unknown': 'si tu casero es gran tenedor',
  'client.rental.reason.index_month_doubtful': 'qué dato del índice estaba publicado ese día',
  'client.rental.reason.agreement_unknown': 'si lo pactasteis por escrito',
  'client.rental.reason.agreement_verbal': 'si se puede probar que la aceptaste de palabra',
  'client.rental.reason.notice_form_doubtful':
    'si un aviso por correo o mensaje cuenta como aviso por escrito',
  'client.rental.reason.notice_missing_paid':
    'si pagar la subida sin aviso por escrito cuenta como aceptarla',
  'client.rental.reason.interest_day_count': 'si el año de intereses cuenta 365 días o 360',
  'client.rental.reason.extraordinary_cap_reach':
    'si los topes extraordinarios de la renta alcanzan a los gastos',
  'client.rental.reason_list': '{a}, de {b}',
  'client.rental.reason_join': '{a} y de {b}',
  'client.rental.share.out': 'No se suma al total mientras esa duda siga abierta.',
  'client.rental.share.lowest': 'Al total se suma solo la cuenta más baja: {importe}.',
  'client.rental.hint.company_landlord':
    'En tu contrato el casero es una empresa: puede ser gran tenedor.',
  'client.rental.norm.in_force': 'en vigor',
  'client.rental.norm.pending_validation': 'pendiente de convalidación',
  'client.rental.norm.repealed': 'derogada el {fecha}',
  'client.rental.decree_state.pending_validation': 'pendiente de convalidación',
  'client.rental.decree_state.in_force': 'convalidado por el Congreso',
  'client.rental.decree_state.repealed': 'derogado por el Congreso',
  'client.rental.source.since': 'con efectos desde el {desde}',
  'client.rental.source.between': 'con efectos del {desde} al {hasta}',

  'client.rental.detail.base': 'Renta de partida',
  'client.rental.detail.agreed': 'Lo pactado',
  'client.rental.detail.cap': 'Tope legal',
  'client.rental.detail.max_rent': 'Renta máxima',
  'client.rental.detail.charged': 'Renta que pagas',
  'client.rental.detail.months': 'Meses contados',
  'client.rental.detail.monthly': 'De más cada mes',
  'client.rental.detail.accumulated': 'De más en total',
  'client.rental.detail.index': '{indice} de {mes}: {tasa}, publicado el {fecha}',
  'client.rental.detail.index_flash': '{indice} adelantado de {mes}: {tasa}, publicado el {fecha}',
  'client.rental.detail.fixed_rate': '{tasa} fijo',
  'client.rental.detail.reading_low': 'Una cuenta',
  'client.rental.detail.reading_high': 'La otra cuenta',
  'client.rental.index.irav': 'IRAV',
  'client.rental.index.ipc': 'IPC',
  'client.rental.index.igc': 'IGC',

  'client.rental.info.serpavi':
    'SERPAVI, precio de referencia del alquiler (Ministerio de Vivienda)',
  'client.rental.info.lau': 'Ley de Arrendamientos Urbanos (BOE)',
  'client.rental.info.stressed_zone.title': 'Zona tensionada',
  'client.rental.info.stressed_zone.text_yes':
    'En una zona tensionada la renta inicial puede tener tope (art. 17.6 y 17.7 LAU). Esta revisión no lo calcula; el precio de referencia está en SERPAVI.',
  'client.rental.info.stressed_zone.text_unknown':
    'Si la vivienda está en una zona tensionada, la renta inicial puede tener tope (art. 17.6 y 17.7 LAU). Las zonas las declara cada comunidad; el precio de referencia está en SERPAVI.',
  'client.rental.info.reference_price.title': 'Precio de referencia',
  'client.rental.info.reference_price.text':
    'En las actualizaciones del 8 de octubre de 2026 al 31 de diciembre de 2027, el Real Decreto-ley 29/2026, {estado}, dice que no cabe ninguna subida si la renta supera el límite de precio que le sea aplicable según el sistema de índices de referencia; no dice en qué casos se aplica ese límite. Esta revisión no lo calcula; el precio está en SERPAVI.',
  'client.rental.info.minimum_term.title': 'Hasta cuándo dura tu contrato',
  'client.rental.info.minimum_term.text':
    'Tu contrato acaba el {contractEnd}. Con la prórroga obligatoria, tu plazo mínimo acaba el {mandatoryEnd}.',
  'client.rental.info.notice_windows.title': 'Prórroga año a año',
  'client.rental.info.notice_windows.text':
    'Si nadie avisa a tiempo (el casero, hasta el {landlordBy}; tú, hasta el {tenantBy}), el contrato sigue año a año hasta el {tacitUntil}.',
  'client.rental.info.extensions_rdl28.title': 'Prórrogas desde el 15 de noviembre de 2026',
  'client.rental.info.extensions_rdl28.text':
    'El Real Decreto-ley 28/2026, {estado}, cambia las prórrogas desde el 15 de noviembre de 2026. Tu plazo mínimo acaba el {mandatoryEnd}.',
  'client.rental.info.extension_rdl29.title': 'Prórroga extraordinaria',
  'client.rental.info.extension_rdl29.text':
    'El Real Decreto-ley 29/2026, {estado}, prevé una prórroga extraordinaria para los contratos cuya prórroga obligatoria, prórroga tácita o tácita reconducción acaba entre el {from} y el {until}.',
  'client.rental.info.deposit_lodging.title': 'Depósito de la fianza',
  'client.rental.info.deposit_lodging.text':
    'El casero deposita la fianza en el organismo de la comunidad autónoma que lo prevea (disposición adicional 3.ª LAU).',
  'client.rental.info.regional_rules.title': 'Normas de tu comunidad',
  'client.rental.info.regional_rules.text':
    '{comunidad} puede tener normas propias que se suman a las estatales. Esta revisión solo aplica las estatales.',
  'client.rental.info.meters.title': 'Suministros con contador',
  'client.rental.info.meters.text':
    'La luz, el agua o el gas con contador los pagas según lo que gastas (art. 20.3 LAU, art. 20.4 desde el 8 de octubre de 2026), así que no se revisan aquí.',
  'client.rental.info.guarantee_return.title': 'Devolución de las garantías',
  'client.rental.info.guarantee_return.text':
    'Las garantías en dinero, además de la fianza, también vuelven a ti al acabar el contrato.',
  'client.rental.info.closing_document.title': 'Documento de finalización',
  'client.rental.info.closing_document.text':
    'Desde el 8 de octubre de 2026, si al dejar la vivienda no hay un documento de finalización, se presume que la devolviste en buen estado (art. 36.7 LAU).',

  'client.rental.unchecked.initial_rent_cap': 'El tope de la renta inicial en zonas tensionadas.',
  'client.rental.unchecked.regional_rules': 'Las normas propias de tu comunidad autónoma.',
  'client.rental.unchecked.extensions': 'Las prórrogas y los preavisos, más allá de sus fechas.',
  'client.rental.unchecked.damage': 'Si los desperfectos justifican un descuento de la fianza.',
  'client.rental.unchecked.later_agreements': 'Si un acuerdo posterior cambió el contrato.',

  'client.rental.calculation.item.not_entered': 'No has metido este dato.',
  'client.rental.calculation.rent_update.base_initial':
    'Se parte de la renta del contrato: {rent}.',
  'client.rental.calculation.rent_update.base_previous_max':
    'Se parte de la renta máxima del año anterior, no de la cobrada: {rent}.',
  'client.rental.calculation.rent_update.base_from_answer':
    'Sin la subida del año anterior, se parte de la renta que pagabas antes: {rent}.',
  'client.rental.calculation.rent_update.no_clause':
    'El contrato no prevé actualizar la renta, así que no cabe subida (art. 18.1 LAU).',
  'client.rental.calculation.rent_update.before_anniversary_one':
    'Se cobró 1 mes con la renta nueva antes del aniversario del {anniversary}; en él tocaba pagar {base}.',
  'client.rental.calculation.rent_update.before_anniversary_many':
    'Se cobraron {months} meses con la renta nueva antes del aniversario del {anniversary}; en ellos tocaba pagar {base}.',
  'client.rental.calculation.rent_update.second_rise':
    'Ya hubo una subida en el año del aniversario del {anniversary}: la del {date} no cabe.',
  'client.rental.calculation.rent_update.figure.index':
    '{index} de {month}: {rate}, publicado el {published}',
  'client.rental.calculation.rent_update.figure.flash':
    '{index} adelantado de {month}: {rate}, publicado el {published}',
  'client.rental.calculation.rent_update.figure.fixed': '{rate} fijo',
  'client.rental.calculation.rent_update.agreed': 'Lo que pacta el contrato: {rate}.',
  'client.rental.calculation.rent_update.agreed_other':
    'El contrato pacta otra fórmula: la subida solo se compara con el tope.',
  'client.rental.calculation.rent_update.cap': 'Tope legal: {rate}.',
  'client.rental.calculation.rent_update.max_rent': 'Renta máxima: {base} más el {rate}, {max}.',
  'client.rental.calculation.rent_update.negative_rate':
    'La variación fue del {rate}: no permite subir.',
  'client.rental.calculation.rent_update.agreed_in_writing':
    'Aceptaste la subida por escrito, así que no se compara con el índice.',
  'client.rental.calculation.rent_update.agreed_verbally':
    'Aceptaste la subida de palabra: si se puede probar, vale como pacto y no se compara con el índice.',
  'client.rental.calculation.rent_update.large_landlord_cap':
    'Si tu casero es gran tenedor, el tope se aplica aunque aceptaras la subida.',
  'client.rental.calculation.rent_update.charged_before_notice_one':
    'Se cobró 1 mes con la renta nueva antes del mes siguiente al aviso por escrito; en él tocaba pagar {base}.',
  'client.rental.calculation.rent_update.charged_before_notice_many':
    'Se cobraron {months} meses con la renta nueva antes del mes siguiente al aviso por escrito; en ellos tocaba pagar {base}.',
  'client.rental.calculation.rent_update.notice_not_written_one':
    'Sin aviso por escrito, se cobró 1 mes con la renta nueva cuando tocaba pagar {base}.',
  'client.rental.calculation.rent_update.notice_not_written_many':
    'Sin aviso por escrito, se cobraron {months} meses con la renta nueva cuando tocaba pagar {base}.',
  'client.rental.calculation.rent_update.accepted_by_paying':
    'No te avisaron por escrito, pero pagaste la subida: si eso cuenta como aceptarla, la renta nueva valía desde el aniversario.',
  'client.rental.calculation.rent_update.accepted_by_paying_up_to_max':
    'No te avisaron por escrito, pero pagaste la subida: si eso cuenta como aceptarla, desde el aniversario valía la subida hasta la renta máxima. Lo que pasa de ella lo pagas de más igualmente.',
  'client.rental.calculation.rent_update.months': 'Meses contados: {months}, de {from} a {to}.',
  'client.rental.calculation.rent_update.until_today':
    'Como no has metido una subida posterior, la cuenta supone que la renta siguió así hasta hoy. Si el casero la corrigió después, es menos.',
  'client.rental.calculation.rent_update.five_years':
    'Solo cuentan los últimos 5 años, el plazo de prescripción que da el Código Civil a estas acciones (arts. 1964.2 y 1966).',
  'client.rental.calculation.rent_update.monthly_over': 'Pagas {monthly} de más cada mes.',
  'client.rental.calculation.rent_update.within_limit': 'La renta nueva no pasa de la máxima.',
  'client.rental.calculation.rent_update.other_clause_within_cap':
    'La renta nueva no pasa del tope; lo que pacta tu contrato no se puede comprobar.',
  'client.rental.calculation.rent_update.index_not_loaded':
    'El dato del índice de ese mes aún no está en esta revisión, así que no se calcula.',
  'client.rental.calculation.rent_update.index_publication_unknown':
    'No se sabe qué día se publicó el dato del índice de ese mes, así que no se calcula.',
  'client.rental.calculation.rent_update.index_none_published':
    'El índice aún no se publicaba ese día, así que no se puede aplicar.',
  'client.rental.calculation.rent_update.flash_not_loaded':
    'Ese día ya había un IPC adelantado que esta revisión no tiene, así que no se calcula.',
  'client.rental.calculation.rent_update.too_many_readings':
    'Hay demasiadas dudas abiertas a la vez para calcular esta subida.',
  'client.rental.calculation.fees.company_landlord':
    'En un contrato firmado desde el 6 de marzo de 2019 con una empresa como casero, estos gastos son de la empresa.',
  'client.rental.calculation.fees.person_landlord':
    'Con un casero persona y un contrato anterior al 26 de mayo de 2023, la ley no ponía estos gastos a su cargo.',
  'client.rental.calculation.fees.landlord_pays':
    'Desde el 26 de mayo de 2023, la gestión inmobiliaria y la formalización del contrato son del casero.',
  'client.rental.calculation.fees.any_name':
    'Desde el 8 de octubre de 2026 no se te puede cobrar la gestión ni la formalización, se llame como se llame.',
  'client.rental.calculation.fees.other_name':
    'Puede ser un honorario con otro nombre: el art. 20.1 LAU, en su redacción anterior al Real Decreto-ley 29/2026, pone a cargo del casero la gestión inmobiliaria y la formalización del contrato.',
  'client.rental.calculation.fees.requested_in_writing':
    'Si pediste ese servicio por escrito, la ley permite cobrarlo.',
  'client.rental.calculation.fees.paid_over': 'Pagaste {amount} por ello.',
  'client.rental.calculation.guarantees.deposit_excess':
    'La fianza es de una mensualidad: de los {deposit}, {excess} pasan de los {rent} y cuentan como garantía.',
  'client.rental.calculation.guarantees.money': 'Garantías en dinero: {money}; el tope es {cap}.',
  'client.rental.calculation.guarantees.over_cap': 'Pasan del tope {amount}.',
  'client.rental.calculation.guarantees.within_cap': 'No pasan del tope.',
  'client.rental.calculation.guarantees.long_contract':
    'Con una duración pactada de {months} meses, por encima de {limit}, la ley no pone tope a las garantías.',
  'client.rental.calculation.guarantees.not_money':
    'Esta garantía no es dinero: no se suma al tope en euros.',
  'client.rental.calculation.guarantees.only_money_compared':
    'Solo las garantías en dinero se comparan con el tope.',
  'client.rental.calculation.guarantees.insurance_banned':
    'Desde el 8 de octubre de 2026 no se puede exigir un seguro de impago.',
  'client.rental.calculation.guarantees.insurance_before_ban':
    'Antes del 8 de octubre de 2026, si un seguro de impago cuenta dentro del tope de dos mensualidades no está resuelto.',
  'client.rental.calculation.advance.over_cap':
    'Pagaste {months} mensualidades por adelantado y la ley permite una: pasan del tope {amount}, a {rent} al mes.',
  'client.rental.calculation.advance.within_cap': 'No pasa de una mensualidad por adelantado.',
  'client.rental.calculation.charges.not_in_contract':
    'Este gasto no aparece en tu contrato; te cobraron {charged}.',
  'client.rental.calculation.charges.no_annual_amount':
    'El contrato no fija su importe al año, que el art. 20.1 LAU pide para pasártelo.',
  'client.rental.calculation.charges.agreed': 'Importe al año pactado: {amount}.',
  'client.rental.calculation.charges.year_cap':
    'En {year} la renta podía subir un {rise} y el gasto, el doble: de {previous} a {cap}.',
  'client.rental.calculation.charges.over_cap':
    'Te cobraron {charged} y el máximo era {cap}: {amount} de más.',
  'client.rental.calculation.charges.year_unclear':
    'En {year} te cobraron {charged}, más de vez y media lo pactado al año: puede que entren recibos de otro año. Comprueba a qué año corresponde cada recibo.',
  'client.rental.calculation.charges.within_cap': 'Te cobraron {charged}, sin pasar de {cap}.',
  'client.rental.calculation.charges.rise_upper_bound':
    'Esa cifra es solo un máximo, porque tu contrato pacta otra fórmula: lo cobrado no pasa de ahí.',
  'client.rental.calculation.charges.rise_not_checkable':
    'La subida que permitía la renta en {year} no se puede calcular, así que tampoco la del gasto.',
  'client.rental.calculation.charges.too_many_readings':
    'Hay demasiadas dudas abiertas a la vez para calcular este gasto.',
  'client.rental.calculation.charges.past_first_years':
    'Pasados los {years} primeros años del contrato, la ley no limita cuánto sube este gasto.',
  'client.rental.calculation.charges.tax_outside_cap':
    'Es un tributo: queda fuera del límite de subida de los gastos.',
  'client.rental.calculation.charges.tax_banned':
    'En un contrato firmado desde el 8 de octubre de 2026, los tributos de la vivienda no se te pueden pasar salvo que debas pagarlos tú; te cobraron {charged}.',
  'client.rental.calculation.charges.waste_may_be_tax':
    'La tasa de basuras es un tributo en la mayoría de municipios: queda fuera del límite de subida.',
  'client.rental.calculation.charges.other_kind':
    'Puede ser un suministro con contador, que es tuyo, o un tributo: no se compara con un límite.',
  'client.rental.calculation.deposit.pending':
    'Fianza {deposit}; devuelto {returned}; descontado {deducted}; queda {pending}.',
  'client.rental.calculation.deposit.deduction.damage': 'Descuento por desperfectos: {amount}.',
  'client.rental.calculation.deposit.deduction.cleaning': 'Descuento por limpieza: {amount}.',
  'client.rental.calculation.deposit.deduction.unpaid_rent':
    'Descuento por renta pendiente: {amount}.',
  'client.rental.calculation.deposit.deduction.unpaid_bills':
    'Descuento por recibos pendientes: {amount}.',
  'client.rental.calculation.deposit.deduction.wear': 'Descuento por desgaste: {amount}.',
  'client.rental.calculation.deposit.deduction.other': 'Otro descuento: {amount}.',
  'client.rental.calculation.deposit.deductions_not_judged':
    'Esta revisión no valora si los descuentos están justificados.',
  'client.rental.calculation.deposit.owed': 'Te deben {amount} de la fianza.',
  'client.rental.calculation.deposit.not_yet_due':
    'El casero tiene hasta el {due} para devolverla.',
  'client.rental.calculation.deposit.returned_in_full': 'No queda nada por devolver.',
  'client.rental.calculation.deposit.returned_on_time':
    'Te la devolvieron antes del {from}, cuando habría empezado a correr el interés.',
  'client.rental.calculation.deposit.returned_after_month':
    'Te la devolvieron el {from}, el día en que empezaba a correr el interés: no da intereses.',
  'client.rental.calculation.deposit.late_part_above_month':
    'Lo devuelto tarde es lo que pasaba de una mensualidad ({rent}), que no genera interés.',
  'client.rental.calculation.deposit.interest_not_yet': 'El interés empieza a correr el {from}.',
  'client.rental.calculation.deposit.interest_deposit_only':
    'Solo genera interés la fianza, una mensualidad ({rent}); lo que pasaba de ella es otra garantía.',
  'client.rental.calculation.deposit.interest_stretch_one':
    '{amount} del {from} al {to}: 1 día al {rate} sobre {yearDays} días al año, {interest}.',
  'client.rental.calculation.deposit.interest_stretch_many':
    '{amount} del {from} al {to}: {days} días al {rate} sobre {yearDays} días al año, {interest}.',
  'client.rental.calculation.deposit.interest_day_count':
    'Ninguna norma dice si el año de intereses cuenta 365 días o 360: se hacen las dos cuentas.',
  'client.rental.calculation.deposit.interest_total': 'Intereses: {total}.',
  'client.rental.calculation.deposit.interest_rate_not_loaded':
    'El interés legal de {year} aún no está en esta revisión: desde ese año no se cuenta.',
  // The household domestic worker review's engine phrases.
  'client.household.calculation.minimum_wage.not_published':
    'El SMI de {year} aún no se ha publicado en el BOE. Como referencia, el de {referenceYear}: {reference}. Para {year} no se calcula ninguna diferencia.',
  'client.household.calculation.minimum_wage.not_loaded':
    'Esta revisión no tiene el SMI de ese año: no se compara.',
  'client.household.calculation.minimum_wage.minimum':
    'SMI de {year}: {monthly} al mes en 14 pagas, {annual} al año, para 40 horas a la semana. Con {hours} horas a la semana se aplica en proporción ({coefficient}): {requiredMonthly} al mes, {requiredAnnual} al año.',
  'client.household.calculation.minimum_wage.twelve_payments_enough':
    'Solo con las doce mensualidades cobras {paid} al año en dinero: llegas al mínimo aunque no se sumen las pagas extra.',
  'client.household.calculation.minimum_wage.extra_pays_unknown':
    'Con las doce mensualidades cobras {paid} al año y no se sabe el importe de las pagas extra: no se puede decir si llegas al mínimo.',
  'client.household.calculation.minimum_wage.paid_prorated':
    'Cobras {monthly} al mes en dinero, con las pagas extra incluidas: {annual} al año.',
  'client.household.calculation.minimum_wage.paid_apart':
    'Cobras {monthly} al mes en dinero y {extras} al año en pagas extra: {annual} al año.',
  'client.household.calculation.minimum_wage.shortfall':
    'Podrían faltarte {annual} al año, unos {monthly} al mes.',
  'client.household.calculation.minimum_wage.monthly_cash':
    'Con alojamiento o manutención, lo que se paga en dinero cada mes tiene que llegar al salario mínimo en cómputo mensual (art. 8.2): {required} al mes, y te pagan {paid}.',
  'client.household.calculation.minimum_wage.shortfall_accrued':
    'En los {days} días de {year} que cuenta la revisión, unos {accrued}.',
  'client.household.calculation.minimum_wage.hourly':
    'Mínimo por hora de {year} para quien trabaja por horas y no vive en la casa: {minimum}. Cobras {paid} la hora.',
  'client.household.calculation.minimum_wage.hourly_includes_everything':
    'Ese salario mínimo por hora incluye todos los conceptos retributivos y se paga en dinero (art. 8.5). La norma no nombra las vacaciones ni las pagas extra; la revisión las entiende incluidas en ese mínimo y no las cuenta aparte.',
  'client.household.calculation.minimum_wage.hourly_shortfall':
    'Te faltan {difference} por cada hora trabajada.',
  'client.household.calculation.in_kind.share':
    'El salario en especie ({inKind}) es el {share} % de tu salario total ({total}). El máximo es el {cap} %.',
  'client.household.calculation.in_kind.share_annual':
    'Contando el año entero con las pagas extra, el salario en especie ({inKind}) es el {share} % de tu salario total ({total}). El máximo es el {cap} %.',
  'client.household.calculation.in_kind.extra_pays_unknown':
    'Sin el importe de las pagas extra no se puede medir el año entero, y con ellas el porcentaje podría quedar dentro del límite: no se cuenta como superado.',
  'client.household.calculation.in_kind.cash_only':
    'El mínimo se compara con lo que cobras en dinero: la manutención y el alojamiento no cuentan para llegar a él.',
  'client.household.calculation.extra_pays.prorated':
    'Tus pagas extra están repartidas en las doce mensualidades. La norma las fija al final de cada semestre salvo pacto en otro sentido, así que repartirlas así requiere ese pacto.',
  'client.household.calculation.extra_pays.fewer_than_two':
    'Tienes {count} al año y la norma prevé dos pagas extra, una al final de cada semestre.',
  'client.household.calculation.extra_pays.once_a_year':
    'La norma fija las pagas extra al final de cada semestre salvo pacto: pagarlas de otra forma podría ser válido si lo pactaste.',
  'client.household.calculation.extra_pays.two_or_more':
    'Tienes {count} pagas extra al año; la norma prevé al menos dos, al final de cada semestre salvo pacto.',
  'client.household.calculation.working_time.weekly_hours':
    'Trabajas {hours} horas a la semana de trabajo efectivo; la jornada ordinaria es de {limit} como máximo, y lo que pase de ahí serían horas extraordinarias.',
  'client.household.calculation.working_time.presence_apart':
    'El tiempo de presencia se cuenta aparte y no suma a esa jornada.',
  'client.household.calculation.working_time.rest':
    'Descansas {hours} horas entre jornadas; el mínimo es de {limit}.',
  'client.household.calculation.working_time.rest_live_in':
    'Descansas {hours} horas entre jornadas. Si vives en la casa, el descanso puede bajar hasta {limit} horas.',
  'client.household.calculation.working_time.rest_made_up':
    'La diferencia hasta las 12 horas se compensa en el plazo de cuatro semanas.',
  'client.household.calculation.working_time.rest_not_made_up':
    'La diferencia hasta las 12 horas no se compensa en el plazo de cuatro semanas.',
  'client.household.calculation.working_time.rest_made_up_unknown':
    'No consta si la diferencia hasta las 12 horas se compensa en el plazo de cuatro semanas.',
  'client.household.calculation.working_time.rest_below':
    'Descansas {hours} horas entre jornadas y el mínimo es de {limit}.',
  'client.household.calculation.working_time.rest_below_live_in':
    'Descansas {hours} horas entre jornadas: menos de las {liveInLimit} a las que, como mucho, puede bajar el descanso de quien vive en la casa, y menos de las {limit} generales.',
  'client.household.calculation.working_time.weekly_rest':
    'Tu descanso semanal es de {hours} horas; el mínimo es de {limit}.',
  'client.household.calculation.holidays.days':
    'Tienes {days} días naturales de vacaciones al año; el mínimo es de {limit}.',
  'client.household.calculation.holidays.stretch':
    'Tu periodo de vacaciones más largo es de {days} días seguidos; al menos uno ha de ser de {limit}.',
  'client.household.calculation.termination.et_cause':
    'La relación termina por una causa del artículo 49.1 del Estatuto de los Trabajadores. Esta revisión no valora esa causa ni la hora a la que se comunicó la decisión de terminar (artículo 11.4), que solo mira en el desistimiento.',
  'client.household.calculation.termination.cause.income_drop_or_expense_rise':
    'La causa indicada es una disminución de los ingresos de la familia o un aumento de sus gastos por una circunstancia sobrevenida.',
  'client.household.calculation.termination.cause.family_needs_change':
    'La causa indicada es un cambio sustancial en las necesidades de la familia.',
  'client.household.calculation.termination.cause.loss_of_trust':
    'La causa indicada es la pérdida de confianza, que ha de ser razonable y proporcionada.',
  'client.household.calculation.termination.cause_truth_not_judged':
    'La revisión mira solo la categoría de la causa; no valora si es cierta.',
  'client.household.calculation.termination.cause_none':
    'El desistimiento no indica ninguna causa y la norma exige una de tres.',
  'client.household.calculation.termination.cause_other':
    'La causa indicada no es una de las tres que admite la norma: menos ingresos o más gastos de la familia por una circunstancia sobrevenida, cambio sustancial de sus necesidades o pérdida de confianza razonable y proporcionada.',
  'client.household.calculation.termination.not_in_writing':
    'El desistimiento no se comunicó por escrito y la norma lo exige.',
  'client.household.calculation.termination.cause_not_in_writing':
    'El escrito no expresa la causa y la norma exige que la exprese.',
  'client.household.calculation.termination.in_writing':
    'El desistimiento se comunicó por escrito y con su causa.',
  'client.household.calculation.termination.writing_unknown':
    'No consta si se comunicó por escrito y con su causa.',
  'client.household.calculation.dismissal.no_written_notice':
    'Sin la comunicación por escrito, la norma presume que se trata de un despido y podrían aplicarse sus reglas.',
  'client.household.calculation.base.minimum_wage':
    'Lo que cobras queda por debajo del salario mínimo de tus horas, así que la cifra se calcula sobre ese mínimo. La norma no lo dice expresamente: es una lectura.',
  'client.household.calculation.dismissal.no_cause_in_writing':
    'El escrito tiene que decir la causa (art. 11.2). Sin ella no cumple la forma escrita, y la norma presume que se trata de un despido y podrían aplicarse sus reglas (art. 11.3).',
  'client.household.calculation.dismissal.no_severance':
    'Sin la indemnización puesta a tu disposición a la vez que te comunicaron la extinción, la norma presume que se trata de un despido y podrían aplicarse sus reglas.',
  'client.household.calculation.dismissal.unknown':
    'Según lo que contestas no se puede descartar que falten el escrito o la indemnización, y sin ellos la norma presume que se trata de un despido.',
  'client.household.calculation.dismissal.none_of_the_two':
    'Hubo escrito y se puso a tu disposición la indemnización: por esos dos motivos la norma no presume el despido.',
  'client.household.calculation.dismissal.none_of_the_two_no_severance_due':
    'Hubo escrito y, con esta forma de contar el año incompleto, no se debía indemnización: no faltó ponerla a tu disposición y la norma no presume el despido.',
  'client.household.calculation.dismissal.short_notice':
    'Un preaviso más corto no lleva a esa presunción, pero se te debe la diferencia.',
  'client.household.calculation.dismissal.figure_difference':
    'Un error disculpable en el importe de la indemnización no lleva a esa presunción, pero se te debe la diferencia; si el importe fuera muy inferior, podría valorarse de otro modo.',
  'client.household.calculation.night.notice_time':
    'Te comunicaron el fin de la relación a las {time}.',
  'client.household.calculation.night.on_the_hour':
    'Con quien vive en la casa, la decisión de terminar no podrá llevarse a cabo entre las 17:00 y las 08:00; la revisión lo mira por la hora del aviso. A las 17:00 o a las 08:00 en punto no queda claro si esa hora está dentro, y no se cuenta.',
  'client.household.calculation.night.serious_breach_alleged':
    'Entre las 17:00 y las 08:00 solo cabe si la terminación se debe a una falta muy grave a los deberes de lealtad y confianza; esta revisión no valora si la hubo.',
  'client.household.calculation.night.inside':
    'Con quien vive en la casa, la decisión de terminar no podrá llevarse a cabo entre las 17:00 y las 08:00, salvo falta muy grave a los deberes de lealtad y confianza; la revisión lo mira por la hora a la que te lo comunicaron.',
  'client.household.calculation.severance.figure':
    'Indemnización: 12 días de salario por año de servicio. Son {days} días a {daily} al día: {amount}.',
  'client.household.calculation.severance.capped':
    'La indemnización tiene un tope de {months} mensualidades: queda en {amount}.',
  'client.household.calculation.severance.not_made_available':
    'No se puso a tu disposición a la vez que te comunicaron la extinción: se te debe entera.',
  'client.household.calculation.severance.shortfall':
    'Se puso a tu disposición {offered}: faltan {difference}.',
  'client.household.calculation.severance.offered_unknown':
    'No consta qué importe se puso a tu disposición.',
  'client.household.calculation.severance.salary_unknown':
    'Sin tu salario en dinero no se puede calcular la indemnización.',
  'client.household.calculation.severance.prorated_note':
    'Esta lectura cuenta como un día cada mes empezado y es lo más que podría salir. La norma no dice cómo contar un año incompleto, así que el total solo cuenta la lectura que usa los años completos.',
  'client.household.calculation.notice.days':
    'Preaviso: {required} días naturales, contados desde el día siguiente al aviso. Se dieron {given} y faltan {missing}.',
  'client.household.calculation.notice.salary_unknown':
    'Sin tu salario en dinero no se puede valorar en euros lo que falta de preaviso.',
  'client.household.calculation.notice.substitute':
    'Los {missing} días que faltan se pueden sustituir por su salario: a {daily} al día, {amount}.',
  'client.household.calculation.notice.substitute_paid': 'Se te pagaron {paid}: cubren esos días.',
  'client.household.calculation.notice.substitute_short':
    'Se te pagaron {paid}: faltan {difference}.',
  'client.household.calculation.notice.leave':
    'Durante el preaviso, la norma da a quien trabaja a tiempo completo {hours} horas semanales retribuidas para buscar trabajo.',
  'client.household.calculation.unemployment.situation':
    'El desistimiento del artículo 11.2 es una situación legal de desempleo: podrías pedir la prestación por desempleo.',
  'client.household.calculation.unemployment.general_rules':
    'Desde el 1 de octubre de 2022 el desempleo se cotiza y se aplican las reglas generales: 360 días cotizados en los últimos seis años (art. 266.b LGSS) que no hayas usado ya para otra prestación (art. 269.2 LGSS), y una prestación del 70 % y después del 60 %. Esta revisión no calcula la prestación.',

  // The household domestic worker review.
  'household.title': 'Empleada de hogar: revisa tu sueldo y el desistimiento frente a la ley',
  'household.description':
    'Comprueba el sueldo, la jornada, las vacaciones, el finiquito y el desistimiento de tu trabajo en una casa frente a la ley, cifra a cifra y con su artículo.',
  'household.h1': 'Comprueba si lo que te pagan en casa es justo',
  'household.lead':
    'Trabajas en una casa: pon tu sueldo, tu jornada y, si ha terminado, cómo terminó, al lado de lo que marca la ley. Cada cifra lleva el artículo del que sale.',
  'household.beta': 'Beta',
  'household.beta_note':
    'Sección en pruebas. Lo que hayas pactado con la familia puede mejorar lo que dice la ley: lo que depende de ello se dice siempre.',
  'household.no_js':
    'La revisión necesita JavaScript. Se hace entera en tu dispositivo y lo que escribes no sale de él.',
  'household.reviewed': 'Revisado el {fecha}',
  'household.app_name': 'Revisión de empleada de hogar',
  'household.form_aria': 'Revisión de empleada de hogar',
  'household.tab.trabajo': 'Trabajo',
  'household.tab.fechas': 'Fechas',
  'household.tab.desistimiento': 'El final',
  'household.tab.sueldo': 'Sueldo',
  'household.tab.jornada': 'Jornada',
  'household.tab.resultado': 'Resultado',
  'household.answer.yes': 'Sí',
  'household.answer.no': 'No',
  'household.answer.unknown': 'No lo sé',

  'household.work.question': '¿Cómo trabajas en la casa?',
  'household.work.legend': 'Tipo de trabajo',
  'household.work.hourly_external': 'Por horas, sin vivir en la casa',
  'household.work.monthly': 'Por meses, sin vivir en la casa',
  'household.work.live_in': 'Viviendo en la casa',

  'household.dates.question': '¿Sigues trabajando?',
  'household.dates.start': 'Fecha de inicio',
  'household.dates.ending': 'Tu situación',
  'household.dates.working': 'Sí, sigo trabajando',
  'household.dates.desistimiento': 'No: la familia ha desistido',
  'household.dates.et_cause': 'No: terminó por otra causa',
  'household.dates.unknown': 'No: no sé cómo terminó',
  'household.dates.end': 'Último día de trabajo',

  'household.pay.question': '¿Cuánto cobras?',
  'household.pay.monthly': 'Sueldo al mes en dinero (bruto)',
  'household.pay.monthly_hint':
    'Antes de descuentos. Si las pagas extra van repartidas, cuéntalas.',
  'household.pay.in_kind': 'Pago en especie al mes',
  'household.pay.in_kind_hint': 'Comida y alojamiento. En blanco si no hay.',
  'household.pay.hourly': 'Precio por hora (bruto)',
  'household.pay.hourly_hint': 'Antes de descuentos, con vacaciones y pagas extra dentro.',
  'household.pay.average': 'Lo que cobras al mes de media (bruto)',
  'household.pay.average_hint': 'Para la indemnización y el preaviso. En blanco si no lo sabes.',

  'household.extras.question': '¿Y las pagas extra?',
  'household.extras.count': 'Pagas extra al año',
  'household.extras.count_hint': '0 si no tienes. La norma prevé dos.',
  'household.extras.prorated': '¿Van repartidas en las doce mensualidades?',
  'household.extras.amount': 'Importe de cada paga extra (bruto)',
  'household.extras.amount_hint': 'En blanco si no lo sabes.',
  'household.extras.when_question': '¿Y cuándo las cobras?',
  'household.time.rest_question': '¿Y los descansos?',
  'household.severance.writing_question': '¿Cómo te lo comunicaron?',
  'household.notice.night_question': '¿A qué hora te avisaron?',
  'household.extras.accrual': '¿Cuándo se pagan?',
  'household.extras.semiannual': 'Al final de cada semestre',
  'household.extras.annual': 'Una vez al año',

  'household.time.question': '¿Cuántas horas trabajas?',
  'household.time.hours': 'Horas de trabajo a la semana',
  'household.time.hours_hint':
    'Trabajo efectivo; la presencia se cuenta aparte. En blanco si no lo sabes.',
  'household.time.rest': 'Descanso más corto entre jornadas (horas)',
  'household.time.rest_made_up': 'Si descansas menos de 12 horas, ¿se compensa en cuatro semanas?',
  'household.time.weekly_rest': 'Descanso semanal seguido (horas)',
  'household.time.weekly_rest_hint': 'Por ejemplo, 36.',

  'household.holidays.question': '¿Y las vacaciones?',
  'household.holidays.days': 'Días naturales de vacaciones al año',
  'household.holidays.stretch': 'Vacaciones seguidas más largas (días)',
  'household.holidays.taken': 'Días ya disfrutados este año',
  'household.holidays.taken_hint': 'Para el finiquito. En blanco si no lo sabes.',

  'household.desistimiento.question': '¿Qué decía el desistimiento?',
  'household.desistimiento.cause': '¿Qué causa indicaba?',
  'household.desistimiento.income_drop_or_expense_rise': 'Menos ingresos o más gastos sobrevenidos',
  'household.desistimiento.family_needs_change': 'Un cambio sustancial de sus necesidades',
  'household.desistimiento.loss_of_trust': 'Pérdida de confianza',
  'household.desistimiento.other': 'Otra causa',
  'household.desistimiento.none': 'Ninguna causa',
  'household.desistimiento.writing': '¿Te lo comunicaron por escrito?',

  'household.severance.question': '¿Y la indemnización?',
  'household.severance.available': '¿Pusieron la indemnización a tu disposición al avisarte?',
  'household.severance.offered': 'Importe a tu disposición (bruto)',

  'household.notice.question': '¿Con cuánta antelación te avisaron?',
  'household.notice.days': 'Días de antelación',
  'household.notice.days_hint':
    'Los días naturales entre el aviso y tu último día. En blanco si no lo sabes.',
  'household.notice.substitute': 'Pago por los días de preaviso que faltaron',
  'household.notice.substitute_hint':
    'Si te pagaron esos días en lugar de avisarte. En blanco si no te pagaron nada.',
  'household.notice.night': '¿Fue entre las 17:00 y las 08:00?',
  'household.notice.serious': '¿Alegaron una falta muy grave a la lealtad y la confianza?',

  'household.result.title': 'Resultado',
  'household.result.summary': 'Resumen',
  'household.result.out_of_scope': 'Fuera de esta revisión',
  'household.result.rules': 'Norma',
  'household.result.how': 'Cómo se calcula',
  'household.result.sources': 'Fuentes',
  'household.result.final_pay': 'Lo que queda por cobrar al terminar',
  'household.result.unemployment': 'Paro',
  'household.result.unemployment_text':
    'Desde el Real Decreto-ley 16/2022, las personas empleadas de hogar pueden cobrar el paro si reúnen los requisitos generales, entre ellos 360 días cotizados por desempleo en los seis años anteriores (arts. 266 y 269.1 de la Ley General de la Seguridad Social). El desistimiento del artículo 11.2 es una situación legal de desempleo (art. 267.1.a) 8.º), como el despido (art. 267.1.a) 3.º), y el desempleo se cotiza desde el 1 de octubre de 2022 (disposición transitoria 2.ª del Real Decreto-ley 16/2022).',
  'household.result.unemployment_link': 'Estima cuánto cobrarías de paro',
  'household.result.unchecked': 'Lo que esta revisión no mira',
  'household.result.restart': 'Empezar de nuevo',

  'household.guide.title': 'Qué marca la ley en el trabajo del hogar',
  'household.guide.lead':
    'Lo esencial de lo que la revisión comprueba, con la norma de la que sale cada cosa. Es información sobre la ley, no asesoramiento.',
  'household.guide.sources': 'Fuentes',
  'household.guide.who': 'Quién está detrás',
  'household.guide.norms': 'Normas',
  'household.guide.faq': 'Preguntas frecuentes',
  'household.guide.pay.title': 'Tu sueldo',
  'household.guide.pay.p1':
    'El salario mínimo interprofesional se aplica también en el servicio del hogar: con jornada completa, de 40 horas a la semana, es la cifra mensual del real decreto del año en 14 pagas y, con menos horas, se aplica en proporción (art. 8.1 del Real Decreto 1620/2011).',
  'household.guide.pay.p2':
    'Quien trabaja por horas y no vive en la casa cobra como mínimo el precio por hora del real decreto del SMI del año. Ese salario mínimo incluye todos los conceptos retributivos y se paga en dinero (art. 8.5); la norma no nombra las vacaciones ni las pagas extra, y la revisión las entiende incluidas en él.',
  'household.guide.pay.p3':
    'El alojamiento y la manutención pueden pactarse como pago en especie, hasta el 30 % del salario total, y no cuentan para llegar al mínimo en dinero (art. 8.2). Hay dos pagas extra al año, una al final de cada semestre salvo pacto en otro sentido (art. 8.4).',
  'household.guide.time.title': 'Jornada, descansos y vacaciones',
  'household.guide.time.p1':
    'La jornada ordinaria es de 40 horas de trabajo efectivo a la semana, y el tiempo de presencia se cuenta aparte (art. 9.1); lo que pase de ahí serían horas extraordinarias (art. 9.3). Entre una jornada y la siguiente hay 12 horas de descanso, que a quien vive en la casa pueden quedar en 10 si la diferencia se compensa en cuatro semanas. El descanso semanal es de 36 horas seguidas.',
  'household.guide.time.p2':
    'Las vacaciones son de 30 días naturales al año, y al menos un periodo ha de ser de 15 días seguidos (art. 9). Si no se cumple, la revisión lo marca como «Por debajo de lo que marca la norma». Estas partidas no llevan importe: la revisión no calcula lo que valen esos días ni los suma a lo que podría faltarte.',
  'household.guide.desistimiento.title': 'El desistimiento de la familia',
  'household.guide.desistimiento.p1':
    'La familia puede terminar la relación por desistimiento solo por una de tres causas, y siempre que estén justificadas: menos ingresos o más gastos de la familia por una circunstancia sobrevenida, un cambio sustancial de sus necesidades o una pérdida de confianza razonable y proporcionada. Se comunica por escrito, con la causa (art. 11.2).',
  'household.guide.desistimiento.p2':
    'La indemnización es de 12 días de salario por año de servicio, con un tope de seis mensualidades, y se pone a disposición simultáneamente a la comunicación de la extinción (art. 11.2). El preaviso es de 20 días si llevas más de un año y de 7 si no, contados desde que te comunican la decisión, y se puede sustituir por el salario de esos días. Son días naturales: en los plazos civiles no se excluyen los inhábiles (art. 5 del Código Civil). Quien trabaja a tiempo completo tiene seis horas semanales pagadas para buscar trabajo durante el preaviso.',
  'household.guide.desistimiento.p3':
    'La revisión mira la categoría de la causa que se indica, no si es cierta: eso lo decide un juzgado.',
  'household.guide.dismissal.title': 'Sin escrito o sin indemnización',
  'household.guide.dismissal.p1':
    'Si falta el escrito, o la indemnización no se puso a disposición con el aviso, la norma presume que no es un desistimiento sino un despido, y podrían aplicarse sus reglas (art. 11.3). Un preaviso más corto o un error disculpable en el importe no llevan a esa presunción: se debe la diferencia.',
  'household.guide.dismissal.p2':
    'Con quien vive en la casa, la decisión de terminar no podrá llevarse a cabo entre las 17:00 y las 08:00 del día siguiente, salvo que se deba a una falta muy grave a los deberes de lealtad y confianza (art. 11.4). La revisión lo mira por la hora a la que te lo comunicaron.',
  'household.guide.incomplete.title': 'Cómo se cuenta un año incompleto',
  'household.guide.incomplete.p1':
    'El texto no dice cómo contar un año incompleto en la indemnización. La revisión cuenta los años completos; la lectura que cuenta un día por cada mes empezado se da solo como «y hasta». El salario diario es el salario anual entre 365.',
  'household.guide.unemployment.title': 'Paro',
  'household.guide.unemployment.p1':
    'Desde el Real Decreto-ley 16/2022, las personas empleadas de hogar pueden cobrar el paro si reúnen los requisitos generales, entre ellos 360 días cotizados por desempleo en los seis años anteriores (arts. 266 y 269.1 de la Ley General de la Seguridad Social). El desistimiento es una situación legal de desempleo (art. 267.1.a) 8.º), como el despido (art. 267.1.a) 3.º), y el desempleo se cotiza desde el 1 de octubre de 2022 (disposición transitoria 2.ª del Real Decreto-ley 16/2022).',
  'household.guide.unemployment.link': 'Estima cuánto cobrarías de paro',
  'household.guide.unchecked.title': 'Lo que la revisión no mira',
  'household.guide.unchecked.p1':
    'Si la causa del desistimiento es cierta, lo que hayas pactado con la familia, las cotizaciones y lo que cobras en neto. Tampoco mira el tiempo de presencia (art. 9.2), las dos horas diarias para las comidas de quien vive en la casa (art. 9.4), el periodo de prueba (art. 6.2) ni la prevención de riesgos laborales (Real Decreto 893/2024). Y no pide nombre, DNI, domicilio, nacionalidad, situación administrativa, salud ni embarazo: no los necesita.',

  'household.faq.minimum_wage': '¿Cuál es el sueldo mínimo en el servicio del hogar?',
  'household.faq.minimum_wage_answer':
    'En {anio}, el SMI es de {mensual} al mes en 14 pagas ({anual} al año) para 40 horas a la semana, y en proporción con menos horas (art. 8.1 del Real Decreto 1620/2011). Quien trabaja por horas y no vive en la casa cobra al menos {hora} la hora, un mínimo que incluye todos los conceptos retributivos (art. 8.5).',
  'household.faq.minimum_wage_not_published':
    'El real decreto del SMI de {anio} aún no está en el BOE. Como referencia, el de {referencia} fija {mensual} al mes en 14 pagas ({anual} al año) para 40 horas a la semana, y {hora} la hora para quien trabaja por horas y no vive en la casa (arts. 8.1 y 8.5 del Real Decreto 1620/2011). Para {anio} no se calcula ninguna diferencia.',
  'household.faq.hourly': '¿Qué incluye el precio por hora?',
  'household.faq.hourly_answer':
    'El salario mínimo por hora de quien trabaja por horas y no vive en la casa incluye todos los conceptos retributivos y se paga en dinero (art. 8.5 del Real Decreto 1620/2011). La norma no nombra las vacaciones ni las pagas extra; la revisión las entiende incluidas en ese mínimo y no las calcula aparte en el finiquito. Por encima del mínimo, lo que hayáis pactado decide.',
  'household.faq.desistimiento': '¿Qué es el desistimiento y qué tiene que cumplir?',
  'household.faq.desistimiento_answer':
    'Es la extinción de la relación por decisión de la familia que regula el art. 11.2 del Real Decreto 1620/2011. Ha de tener una de tres causas, y estar justificada: menos ingresos o más gastos de la familia por una circunstancia sobrevenida, cambio sustancial de sus necesidades o pérdida de confianza razonable y proporcionada. Se comunica por escrito con la causa, y la indemnización se pone a disposición con el aviso: 12 días de salario por año de servicio, con un tope de seis mensualidades. El preaviso es de 20 días si llevas más de un año y de 7 si no (art. 11.2 del Real Decreto 1620/2011); son días naturales, porque en los plazos civiles no se excluyen los inhábiles (art. 5 del Código Civil).',
  'household.faq.dismissal': '¿Cuándo se presume que es un despido?',
  'household.faq.dismissal_answer':
    'Cuando no hay escrito o cuando la indemnización no se puso a disposición con el aviso, la norma presume que es un despido y podrían aplicarse sus reglas (art. 11.3 del Real Decreto 1620/2011). Un preaviso corto o un error disculpable en el importe no lo provocan: se debe la diferencia.',
  'household.faq.night': '¿Pueden avisarme de noche si vivo en la casa?',
  'household.faq.night_answer':
    'La norma dice que, con quien vive en la casa, la decisión de terminar no podrá llevarse a cabo entre las 17:00 y las 08:00 del día siguiente, salvo falta muy grave a los deberes de lealtad y confianza (art. 11.4 del Real Decreto 1620/2011). La revisión lo mira por la hora a la que te lo comunicaron; a las 17:00 o a las 08:00 en punto el texto no aclara si esa hora cuenta, y no la cuenta como infracción.',
  'household.faq.incomplete': '¿Cómo cuenta la revisión un año incompleto?',
  'household.faq.incomplete_answer':
    'El texto no lo dice. La revisión cuenta los años completos de servicio y da la lectura que cuenta un día por cada mes empezado solo como «y hasta», sin sumarla a lo que cuenta. El salario diario es el anual entre 365.',
  'household.faq.working_time': '¿Qué pasa si trabajo más de 40 horas?',
  'household.faq.working_time_answer':
    'La revisión lo marca como «Por encima del límite de la norma». La jornada ordinaria es de 40 horas a la semana de trabajo efectivo, con el tiempo de presencia aparte (art. 9.1 del Real Decreto 1620/2011), y lo que pase de ahí serían horas extraordinarias (art. 9.3). Entre jornadas hay 12 horas de descanso (10 para quien vive en la casa, si se compensa en cuatro semanas) y el descanso semanal es de 36 horas seguidas (arts. 9.4 y 9.5); un descanso más corto sale «Por debajo de lo que marca la norma». Estas partidas no llevan importe: la revisión no calcula lo que valen esas horas ni las suma a lo que podría faltarte.',
  'household.faq.unemployment': '¿Tengo paro como empleada de hogar?',
  'household.faq.unemployment_answer':
    'Desde el Real Decreto-ley 16/2022, las personas empleadas de hogar pueden cobrar el paro si reúnen los requisitos generales, entre ellos 360 días cotizados por desempleo en los seis años anteriores (arts. 266 y 269.1 de la Ley General de la Seguridad Social). El desistimiento es situación legal de desempleo (art. 267.1.a) 8.º), como el despido (art. 267.1.a) 3.º), y el desempleo se cotiza desde el 1 de octubre de 2022 (disposición transitoria 2.ª del Real Decreto-ley 16/2022). Con la estimación del paro puedes ver cuánto y durante cuánto tiempo.',
  'household.faq.data': '¿Qué datos pide la revisión?',
  'household.faq.data_answer':
    'Solo fechas, cifras y respuestas sobre el trabajo y su final. No pide nombre, DNI, domicilio, nacionalidad, situación administrativa, salud ni embarazo. Todo se calcula en tu dispositivo y lo que escribes no sale de él.',

  'client.household.about': 'unos {importe}',
  'client.household.status.below_minimum': 'Por debajo de lo que marca la norma',
  'client.household.status.over_legal_limit': 'Por encima del límite de la norma',
  'client.household.status.missing_requirement': 'Falta un requisito de la norma',
  'client.household.status.warning': 'Aviso: para revisar',
  'client.household.status.dismissal_regime_presumed': 'La norma presume que es un despido',
  'client.household.status.within_limit': 'Dentro de lo que marca la norma',
  'client.household.status.review_it': 'Para revisar',
  'client.household.status.information': 'Información',
  'client.household.status.not_entered': 'No has indicado este dato',
  'client.household.status.not_published': 'El dato de ese año aún no está publicado',
  'client.household.status.not_reviewed_in_this_version': 'No se revisa en esta versión',
  'client.household.status.depends': 'Depende de cómo se cuente',
  'client.household.status.owed': 'Podrían faltarte {importe}',
  'client.household.status.owed_up_to': 'Podrían faltarte {importe}, y hasta {maximo}',
  'client.household.status.depends_up_to':
    'Depende de cómo se cuente: en una lectura podrían faltarte hasta {maximo}',
  'client.household.reading_status.below_minimum': 'por debajo de lo que marca la norma',
  'client.household.reading_status.over_legal_limit': 'por encima del límite de la norma',
  'client.household.reading_status.missing_requirement': 'falta un requisito de la norma',
  'client.household.reading_status.warning': 'aviso',
  'client.household.reading_status.dismissal_regime_presumed': 'la norma presume que es un despido',
  'client.household.reading_status.within_limit': 'dentro de lo que marca la norma',
  'client.household.reading_status.review_it': 'para revisar',
  'client.household.reading_status.information': 'información',
  'client.household.reading_status.not_entered': 'sin dato',
  'client.household.reading_status.not_published': 'dato aún sin publicar',
  'client.household.reading_status.not_reviewed_in_this_version': 'no se revisa en esta versión',
  'client.household.reading_status.owed': 'podrían faltarte {importe}',
  'client.household.reading_line': '{cuando}: {resultado}',
  'client.household.question.incomplete_year':
    'La norma no dice cómo contar un año incompleto. Según la lectura:',
  'client.household.question.notice_service_date':
    'La norma no dice hasta qué día se cuenta el tiempo de servicio para el preaviso. Según la lectura:',
  'client.household.question.in_kind_base':
    'La norma no dice si el 30 % se mide sobre el mes o sobre el año. Según la lectura:',
  'client.household.reading.complete_years_only': 'contando solo los años completos',
  'client.household.reading.prorated_by_months': 'contando un día por cada mes empezado',
  'client.household.reading.measured_at_notice': 'contando el servicio hasta el aviso',
  'client.household.reading.measured_at_termination': 'contando el servicio hasta el último día',
  'client.household.reading.month_without_extra_pays': 'midiendo el mes sin pagas extra',
  'client.household.reading.year_with_extra_pays': 'midiendo el año con las pagas extra',
  'client.household.note.your_answer':
    'Este punto se apoya en lo que has contestado, no en un documento.',
  'client.household.note.agreement':
    'Lo que hayas pactado con la familia puede fijar otra cosa; la revisión no lo conoce.',
  'client.household.norm.in_force': 'en vigor',
  'client.household.norm.pending_validation': 'pendiente de convalidación',
  'client.household.norm.repealed': 'derogada el {fecha}',
  'client.household.source.since': 'con efectos desde el {desde}',
  'client.household.source.between': 'con efectos del {desde} al {hasta}',

  'client.household.finding.smi_monthly': 'Sueldo frente al SMI',
  'client.household.finding.smi_hourly_external': 'Precio por hora frente al mínimo',
  'client.household.finding.smi_in_kind_cap': 'Pago en especie',
  'client.household.finding.extra_pays': 'Pagas extra',
  'client.household.finding.weekly_40': 'Horas a la semana',
  'client.household.finding.rest_between_shifts': 'Descanso entre jornadas',
  'client.household.finding.weekly_rest_36': 'Descanso semanal',
  'client.household.finding.holidays_30': 'Días de vacaciones',
  'client.household.finding.holidays_stretch_15': 'Vacaciones seguidas',
  'client.household.finding.termination_causes': 'Causa de la terminación',
  'client.household.finding.desistimiento_cause': 'Causa del desistimiento',
  'client.household.finding.desistimiento_written': 'Desistimiento por escrito',
  'client.household.finding.dismissal_presumed': 'Presunción de despido',
  'client.household.finding.live_in_night_notice': 'Aviso entre las 17:00 y las 08:00',
  'client.household.finding.desistimiento_severance': 'Indemnización del desistimiento',
  'client.household.finding.desistimiento_notice': 'Preaviso',
  'client.household.finding.desistimiento_leave': 'Horas para buscar trabajo',
  'client.household.finding.unemployment_situation': 'Paro',
  'client.household.finding.transitional_application': 'Aplicación de la reforma',
  'client.household.finding.et_termination_causes': 'Causa de la terminación',
  'client.household.finding.notice_calendar_days': 'Cómo se cuentan los días',
  'client.household.finding.unemployment_contribution': 'Cotización por desempleo',
  'client.household.finding.unemployment_general': 'Paro',

  'client.household.headline.found': 'Hay puntos que no cumplen lo que marca la norma.',
  'client.household.headline.to_review': 'Hay puntos que conviene revisar.',
  'client.household.headline.nothing_found':
    'Con lo que has contestado, no se ve nada por debajo de lo que marca la norma.',
  'client.household.headline.nothing_entered':
    'Con lo que has contestado no hay nada que comparar: faltan datos.',
  'client.household.total.counted': 'Lo que cuenta en todas las lecturas: {importe}.',
  'client.household.total.up_to':
    'Según cómo se cuenten los puntos que la norma deja abiertos, podría llegar a {maximo}.',
  'client.household.total.only_up_to':
    'En la lectura que cuenta no falta nada; en otra, podrían faltar hasta {maximo}.',
  'client.household.total.none': 'No hay importes que sumar.',
  'client.household.total.found_without_amount':
    'Lo que se ha encontrado no lleva un importe que sumar: cada punto explica por qué.',
  'client.household.warning.working_time':
    'Tu jornada pasa de la ordinaria o tus descansos quedan por debajo de lo que marca la norma. Es un aviso: no suma importes.',
  'client.household.warning.holidays':
    'Tus vacaciones quedan por debajo de lo que marca la norma. Es un aviso: no suma importes.',
  'client.household.warning.presumed':
    'Sin escrito con su causa o sin la indemnización a tu disposición, la norma presume que es un despido (art. 11.3).',
  'client.household.warning.night_notice':
    'Con quien vive en la casa, la decisión de terminar no podrá llevarse a cabo entre las 17:00 y las 08:00, salvo falta muy grave a los deberes de lealtad y confianza (art. 11.4). La revisión lo mira por la hora a la que te lo comunicaron.',
  'client.household.ending_unknown':
    'Como no sabes cómo terminó, no se ha revisado el final: ni el desistimiento, ni la indemnización, ni el preaviso, ni lo que queda por cobrar.',
  'client.household.result.lead':
    'Cada punto lleva el artículo del que sale. Es información sobre la ley, no asesoramiento.',
  'client.household.result.lead_out_of_scope':
    'Esta relación queda fuera de la revisión. Es información sobre la ley, no asesoramiento.',
  'client.household.out_of_scope.status': 'Fuera de esta revisión',
  'client.household.out_of_scope.before_reform':
    'La relación terminó antes del 9 de septiembre de 2022, cuando entró en vigor la reforma del Real Decreto-ley 16/2022 (disposición final 7.ª; disposición transitoria 1.ª). Antes se aplicaba otro régimen, que esta revisión no cubre.',
  'client.household.final_pay.pending_salary': 'Salario pendiente',
  'client.household.final_pay.holiday_pay': 'Vacaciones sin disfrutar',
  'client.household.final_pay.extra_pay': 'Pagas extra',
  'client.household.final_pay.severance': 'Indemnización',
  'client.household.final_pay.employer_notice': 'Preaviso',
  'client.household.final_pay.notice_deduction': 'Descuento por preaviso',
  'client.household.final_pay.no_figure': 'No se puede calcular con lo que has contestado',
  'client.household.final_pay.up_to': '{importe}, y hasta {maximo}',
  'client.household.final_pay.extra_missing':
    'No se han calculado las pagas extra porque no has indicado su importe.',
  'client.household.final_pay.hourly_included':
    'Con el precio por hora, la revisión entiende las vacaciones y las pagas extra incluidas en el salario mínimo, que incluye todos los conceptos retributivos (art. 8.5), y no las calcula aparte. Por encima del mínimo, depende de lo pactado.',
  'client.household.final_pay.not_entered':
    'Sin el sueldo mensual no se puede calcular lo que queda por cobrar.',
  'client.household.unchecked.cause_truth':
    'Si la causa que se indica en el desistimiento es cierta.',
  'client.household.unchecked.in_kind_in_severance':
    'Si el pago en especie cuenta en la indemnización: la revisión solo cuenta el dinero.',
  'client.household.unchecked.contributions': 'Las cotizaciones a la Seguridad Social.',
  'client.household.unchecked.net_pay': 'Lo que cobras en neto, tras los descuentos.',
  'client.household.unchecked.presence_time':
    'El tiempo de presencia: como mucho 20 horas a la semana de media en un mes, pagadas al menos como las horas ordinarias, salvo que se compense con descanso (art. 9.2).',
  'client.household.unchecked.live_in_meals':
    'Las dos horas diarias para las comidas principales de quien vive en la casa, que no cuentan como trabajo (art. 9.4).',
  'client.household.unchecked.trial_period':
    'El periodo de prueba: por escrito y de dos meses como mucho, salvo convenio, con un preaviso de siete días naturales como mucho (art. 6.2).',
  'client.household.unchecked.prevention':
    'La prevención de riesgos laborales en el hogar (Real Decreto 893/2024).',

  'client.household.error.invalid_date': 'Escribe una fecha válida.',
  'client.household.error.too_far_ahead': 'Esa fecha queda demasiado lejos.',
  'client.household.error.before_start': 'La fecha es anterior a la de inicio.',
  'client.household.error.after_end': 'La fecha es posterior al último día.',
  'client.household.error.amount_range':
    'Escribe un importe razonable y sin signo menos; el sueldo, mayor que cero.',
  'client.household.error.hours_range': 'Escribe un número de horas razonable.',
  'client.household.error.count_range': 'Escribe un número entero razonable.',
  'client.household.error.invalid_time': 'Escribe una hora válida.',
  'client.household.error.year_range': 'Ese año no es válido.',
  'client.household.error.regime_mismatch': 'Quien vive en la casa no cobra por horas.',
  'client.household.error.notice_before_start':
    'Ese preaviso empieza antes de que empezaras a trabajar.',
  'client.household.error.missing_value': 'Falta este dato.',
  'client.household.error.missing_choice': 'Elige una respuesta.',
  'client.household.error.invalid_amount': 'Escribe una cifra, por ejemplo 1.250,00.',
  'client.household.error.invalid_number': 'Escribe un número entero.',
  'privacy.household.summary':
    'La revisión de empleada de hogar funciona igual: lo que escribes se calcula en tu navegador y no se guarda. No te pide nombre, DNI, domicilio, nacionalidad, situación administrativa, salud ni embarazo.',
  'privacy.household.data_review': 'Lo que escribes en la revisión de empleada de hogar',
  'privacy.household.data_review_where':
    'Solo en tu navegador, mientras la página está abierta. Tus fechas, tu sueldo, tu jornada, tus vacaciones y tus respuestas sobre cómo terminó la relación se calculan en tu dispositivo y no se envían a ningún servidor ni se guardan. Al cerrar o recargar la página, desaparecen.',
  'privacy.household.tracked_sheets': 'En la revisión de empleada de hogar',
  'privacy.household.tracked_sheets_what':
    'Lo mismo que en el finiquito con cada una de sus hojas, del trabajo al resultado: que abres cada una, cuánto tardas en tramos y si vuelves atrás. Si un dato no se acepta, el nombre del campo y qué comprobación no pasó, por ejemplo «fecha de inicio», nunca lo que escribiste. Qué pregunta frecuente abres y de qué punto del resultado abres el cálculo, por su tipo.',
  'privacy.household.tracked_scope': 'Si tu caso queda fuera de la revisión de empleada de hogar',
  'privacy.household.tracked_scope_what':
    'El motivo, de una lista cerrada: que la relación terminó antes de la reforma de septiembre de 2022.',
  'privacy.household.tracked_review': 'Al revisar la empleada de hogar',
  'privacy.household.tracked_review_what':
    'Cómo trabajas (por horas, por meses o viviendo en la casa), el tramo del año del sueldo (2022 o 2023, 2024 o 2025, o desde 2026), cómo va la relación (sigue, desistimiento, otra causa o no lo sabes), si hay pagas extra y cómo (ninguna, repartidas o aparte), si hay pago en especie, y si el desistimiento fue por escrito y con la indemnización a disposición (sí, no o no lo sabes). De cada grupo de puntos (sueldo, jornada, vacaciones, terminación, indemnización y preaviso), el estado que más pesa. Cuánto falta, en un tramo, nunca el importe; cuántas veces revisas y cuánto tardas, en tramos.',
  'legal_notice.household': 'La revisión de empleada de hogar',
  'legal_notice.household.does':
    'Compara el sueldo, la jornada, las vacaciones, el finiquito y el desistimiento de una persona empleada de hogar con lo que fijan el Real Decreto 1620/2011, el Real Decreto-ley 16/2022 y los reales decretos del SMI de cada año, cifra a cifra y con el artículo del que sale cada una.',
  'legal_notice.household.does_not':
    'No valora si la causa de un desistimiento es cierta, ni lo que hayas pactado con la familia, ni las cotizaciones, ni lo que cobras en neto. No pide nombre, DNI, domicilio, nacionalidad, situación administrativa, salud ni embarazo. Informa sobre la ley y no es asesoramiento jurídico.',
  'legal_notice.household.beta':
    'Es una sección en pruebas: puede tener errores mientras se revisa con casos reales. Si ves un punto que no cuadra con la ley, puedes escribir a',
  'privacy.insurance.summary':
    'La revisión de las fechas de tu seguro funciona igual: lo que escribes se calcula en tu navegador y no se guarda. Sus preguntas no piden nombre, DNI, número de póliza ni el nombre de tu aseguradora.',
  'privacy.insurance.data_review': 'Lo que escribes en la revisión de tu seguro',
  'privacy.insurance.data_review_where':
    'Solo en tu navegador, mientras la página está abierta. Las fechas de tu póliza y del aviso de renovación y sus primas se calculan en tu dispositivo y no se envían a ningún servidor ni se guardan. Al cerrar o recargar la página, desaparecen.',
  'privacy.insurance.tracked_sheets': 'En la revisión de tu seguro',
  'privacy.insurance.tracked_sheets_what':
    'Lo mismo que en el finiquito con cada una de sus hojas, de la póliza al resultado: que abres cada una, cuánto tardas en tramos y si vuelves atrás. Si un dato no se acepta, el nombre del campo y qué comprobación no pasó, por ejemplo «día en que vence», nunca lo que escribiste. Qué pregunta frecuente abres.',
  'privacy.insurance.tracked_scope': 'Si tu póliza queda fuera de la revisión de tu seguro',
  'privacy.insurance.tracked_scope_what':
    'El motivo, de una lista cerrada: un seguro de vida, de salud, de decesos u otro que no es de hogar ni de coche, o una póliza que venció antes del 01-01-2016.',
  'privacy.insurance.tracked_review': 'Al revisar tu seguro',
  'privacy.insurance.tracked_review_what':
    'Si es de hogar o de coche y si lo contrataste a distancia (sí, no o no lo sabes). Del plazo para decir que no renuevas, del aviso de cambios, de la prima y del desistimiento, su resultado en un código: por ejemplo, plazo abierto o terminado, aviso a tiempo o tarde, prima que sube, sigue igual o baja. Cuántas veces revisas y cuánto tardas, en tramos. Nunca una fecha, una prima ni el nombre de la aseguradora.',
  'privacy.insurance.data_documents': 'Los documentos del seguro que subes',
  'privacy.insurance.data_documents_where':
    'Solo si eliges subirlos y das tu consentimiento: las condiciones particulares de tu póliza o su recibo y el aviso de renovación o de cambios. Siguen el mismo camino que los demás documentos, por el mismo servidor en España y el mismo modelo en la Unión Europea, y tampoco se guardan. Una póliza lleva datos tuyos y de otras personas: nombres, DNI, la dirección asegurada, la matrícula, cuentas bancarias y a veces datos de salud o de siniestros. El modelo tiene orden de no copiar nombres de personas, DNI, NIE, direcciones, teléfonos, correos, cuentas, números de póliza, matrículas ni firmas, ni nada sobre salud o siniestros; sí copia el nombre de la aseguradora.',
  'privacy.insurance.data_letters': 'Los datos de la carta del seguro',
  'privacy.insurance.data_letters_where':
    'Lo que añades a la carta para decir que no renuevas (tu nombre, tu DNI o NIE, la aseguradora, el número de póliza y la localidad) solo rellena la carta en tu navegador. La carta no sale de tu dispositivo ni se guarda.',
  'privacy.insurance.consent':
    'En el seguro, la póliza y el aviso pueden llevar datos tuyos y de terceros, como quien conduce o vive en la casa, y a veces datos de salud. Por eso también te pedimos tu consentimiento explícito antes de subirlos, con la misma base jurídica. Quien sube los documentos no puede consentir por otras personas: sus datos se tratan por interés legítimo (art. 6.1.f del RGPD), solo mientras el modelo lee, y ni se copian ni se guardan. Si aparecen datos de salud de otra persona, el modelo tampoco los copia. El modelo tiene orden de no copiar esos datos; nada se guarda.',
  'privacy.insurance.tracked_documents': 'Al leer documentos del seguro',
  'privacy.insurance.tracked_documents_what':
    'La lectura de la póliza y del aviso de renovación no envía ningún aviso. Al descargar, si es el informe o la carta para decir que no renuevas y, de la carta, si rellenaste ninguno, alguno o todos sus datos, nunca cuáles. Nunca nada de lo que ponen los documentos ni de lo que escribes en la carta.',
  'legal_notice.insurance': 'La revisión de las fechas de tu seguro',
  'legal_notice.insurance.does':
    'Calcula, para una póliza de hogar o de coche, el último día para comunicar que no la renuevas y si el aviso de cambios llegó con la antelación que pide la Ley de Contrato de Seguro, y, si la contrataste a distancia, el plazo para desistir de la Ley 22/2007. Cada fecha lleva el artículo del que sale.',
  'legal_notice.insurance.does_not':
    'No valora si el precio de tu seguro es caro o barato, ni las coberturas, ni si la suma asegurada se ajusta a lo que vale lo asegurado, ni cómo se valora un siniestro. No pide nombre, DNI ni número de póliza. Informa sobre la ley y no es asesoramiento jurídico.',
  'legal_notice.insurance.beta':
    'Es una sección en pruebas: puede tener errores mientras se revisa con casos reales. Si ves una fecha que no cuadra con la ley, puedes escribir a',
  'privacy.credit.summary':
    'La revisión de la TAE y los plazos de tu crédito funciona igual: lo que escribes se calcula en tu navegador y no se guarda. Sus preguntas no piden nombre, DNI, número de cuenta ni el nombre del prestamista.',
  'privacy.credit.data_review': 'Lo que escribes en la revisión de tu crédito',
  'privacy.credit.data_review_where':
    'Solo en tu navegador, mientras la página está abierta. Los importes, los tipos de interés, las cuotas, los gastos y las fechas de tu crédito se calculan en tu dispositivo y no se envían a ningún servidor ni se guardan. Al cerrar o recargar la página, desaparecen.',
  'privacy.credit.tracked_sheets': 'En la revisión de tu crédito',
  'privacy.credit.tracked_sheets_what':
    'Lo mismo que en el finiquito con cada una de sus hojas, del tipo de crédito al resultado: que abres cada una, cuánto tardas en tramos y si vuelves atrás. Si un dato no se acepta, el nombre del campo y qué comprobación no pasó, por ejemplo «cuándo lo contrataste», nunca lo que escribiste. Qué pregunta frecuente abres.',
  'privacy.credit.tracked_scope': 'Si tu crédito queda fuera de la revisión',
  'privacy.credit.tracked_scope_what':
    'El motivo, de una lista cerrada: una hipoteca, un renting sin compra, un crédito para un negocio, menos de 200 €, más de 100.000 € o un contrato anterior al 25-09-2011.',
  'privacy.credit.tracked_review': 'Al revisar tu crédito',
  'privacy.credit.tracked_review_what':
    'El tipo de crédito (préstamo personal, de coche o tarjeta revolving) y el tramo de años en que lo contrataste (antes de 2011, de 2011 a 2015, de 2016 a 2020 o desde 2021). De cada partida (la TAE, la compensación por devolverlo antes, el descuento del concesionario y el desistimiento), su resultado en un código; de la comparación con el tipo medio, su franja y si se comparó la TAE que sale de las cifras o la del contrato. Si se te ofreció el pase y si ves el resultado con su detalle. Cuántas veces revisas y cuánto tardas, en tramos. Nunca un importe, un tipo de interés, una fecha ni el nombre del prestamista.',
  'privacy.credit.data_documents': 'Los documentos del crédito que subes',
  'privacy.credit.data_documents_where':
    'Solo si eliges subirlos y das tu consentimiento: el contrato, la información previa, el cuadro de amortización, la liquidación de una amortización anticipada o los extractos de la tarjeta. Siguen el mismo camino que los demás documentos, por el mismo servidor en España y el mismo modelo en la Unión Europea, y tampoco se guardan. Un contrato de crédito lleva tu nombre, tu DNI, tu dirección y cuentas o tarjetas, y si hay un seguro vinculado, a veces datos de salud. El modelo tiene orden de no copiar nombres de personas, DNI, NIE, direcciones, teléfonos, correos, cuentas, números de tarjeta ni firmas, ni nada sobre salud; sí copia el nombre del prestamista.',
  'privacy.credit.data_letters': 'Los datos de las cartas del crédito',
  'privacy.credit.data_letters_where':
    'Lo que añades a las cartas (tu nombre, tu DNI o NIE, el prestamista, el número de contrato y la localidad) solo rellena la carta en tu navegador. Las cartas no salen de tu dispositivo ni se guardan.',
  'privacy.credit.consent':
    'En el crédito, el contrato y los demás papeles llevan tus datos personales y, si hay un seguro vinculado, pueden llevar datos de salud de su cuestionario. Por eso también te pedimos tu consentimiento explícito antes de subirlos, con la misma base jurídica. Quien sube los documentos no puede consentir por otras personas: sus datos se tratan por interés legítimo (art. 6.1.f del RGPD), solo mientras el modelo lee, y ni se copian ni se guardan. Si aparecen datos de salud de otra persona, el modelo tampoco los copia. El modelo tiene orden de no copiar esos datos; nada se guarda.',
  'privacy.credit.tracked_documents': 'Al leer documentos del crédito',
  'privacy.credit.tracked_documents_what':
    'La lectura de los documentos del crédito no envía ningún aviso. Al descargar, si es el informe, la carta para pedir la información del crédito o la de la compensación por devolverlo antes y, de una carta, si rellenaste ninguno, alguno o todos sus datos, nunca cuáles. Nunca nada de lo que ponen los documentos ni de lo que escribes en las cartas.',
  'legal_notice.credit': 'La revisión de la TAE y los plazos de tu crédito',
  'legal_notice.credit.does':
    'Vuelve a calcular la TAE de un préstamo personal, una financiación de coche o una tarjeta revolving con las cifras de su contrato, como fija la ley (la Ley 16/2011 o, en los contratos celebrados desde el 25-01-2027, el Real Decreto-ley 44/2026); compara esa TAE con el tipo medio que publica el Banco de España para el mes del contrato; comprueba si lo cobrado por devolverlo antes pasa del tope de la ley y calcula el plazo para desistir. Cada resultado lleva la norma, el criterio o el dato oficial del que sale.',
  'legal_notice.credit.does_not':
    'No valora la transparencia de las cláusulas ni califica tu tipo de interés: la comparación con el tipo medio es una referencia, con su fuente, y un juez valora además las circunstancias del caso. No calcula ningún importe por esa comparación ni enlaza a despachos. No pide nombre, DNI ni número de cuenta. Informa sobre la ley y no es asesoramiento jurídico.',
  'legal_notice.credit.beta':
    'Es una sección en pruebas: puede tener errores mientras se revisa con casos reales. Si ves una cifra que no cuadra con la ley, puedes escribir a',
  'privacy.mortgage.summary':
    'La revisión de tu hipoteca funciona igual: lo que escribes se calcula en tu navegador y no se guarda. Sus preguntas no piden nombre, DNI, domicilio ni el nombre de tu banco.',
  'privacy.mortgage.data_review': 'Lo que escribes en la revisión de tu hipoteca',
  'privacy.mortgage.data_review_where':
    'Solo en tu navegador, mientras la página está abierta. La fecha de la escritura, sus cláusulas, los importes de tus facturas y de tus amortizaciones y sus fechas se calculan en tu dispositivo y no se envían a ningún servidor ni se guardan. Al cerrar o recargar la página, desaparecen.',
  'privacy.mortgage.tracked_sheets': 'En la revisión de tu hipoteca',
  'privacy.mortgage.tracked_sheets_what':
    'Lo mismo que en el finiquito con cada una de sus hojas, de la hipoteca al resultado: que abres cada una, cuánto tardas en tramos y si vuelves atrás. Si un dato no se acepta, el nombre del campo y qué comprobación no pasó, por ejemplo «fecha de la escritura», nunca lo que escribiste. Qué pregunta frecuente abres.',
  'privacy.mortgage.tracked_scope': 'Si tu hipoteca queda fuera de la revisión',
  'privacy.mortgage.tracked_scope_what':
    'El motivo, de una lista cerrada: la pidió una empresa, es sobre un inmueble de un negocio, es la del promotor subrogada al comprar, es multidivisa o inversa, o es un préstamo sin hipoteca.',
  'privacy.mortgage.tracked_review': 'Al revisar tu hipoteca',
  'privacy.mortgage.tracked_review_what':
    'El tramo de fechas de la escritura (antes del 09-12-2007, hasta el 14-05-2013, hasta el 09-11-2018, hasta el 15-06-2019 o desde el 16-06-2019) y si la pediste como particular (sí, no o no lo sabes). De los gastos por ley, de los del reparto del Tribunal Supremo y de las comisiones, su resultado en un código; cuántas facturas metes, en tramos (ninguna, 1-2 o 3 o más); qué cláusulas aparecen en tu escritura, por su tipo (por ejemplo, cláusula suelo o IRPH), nunca su texto; la cifra más alta de las tres líneas, en tramos y sin sumarlas; si se te ofreció el pase y si ves el informe con él. Cuántas veces revisas y cuánto tardas, en tramos. Nunca un importe, un tipo de interés, una fecha ni el nombre del banco.',
  'privacy.mortgage.data_documents': 'Los documentos de la hipoteca que subes',
  'privacy.mortgage.data_documents_where':
    'Solo si eliges subirlos y das tu consentimiento: las páginas de tu escritura y, si las tienes, las facturas de notaría, registro, gestoría y tasación, el modelo 600 del impuesto, la FEIN o la liquidación de una amortización. Siguen el mismo camino que los demás documentos, por el mismo servidor en España y el mismo modelo en la Unión Europea, y tampoco se guardan. Una escritura lleva tu nombre, tu DNI, tu domicilio y los datos de los avalistas, y, si hay un seguro de vida vinculado, a veces datos de salud. El modelo tiene orden de no copiar nombres de personas, DNI, NIE, domicilios, teléfonos, correos, cuentas ni firmas, ni nada sobre salud, tampoco dentro del texto de una cláusula; sí copia el nombre del banco.',
  'privacy.mortgage.data_letters': 'Los datos de las cartas de la hipoteca',
  'privacy.mortgage.data_letters_where':
    'Lo que añades a las cartas (tu nombre, tu DNI o NIE, el banco, el número de préstamo y la localidad) solo rellena la carta en tu navegador. Las cartas no salen de tu dispositivo ni se guardan.',
  'privacy.mortgage.consent':
    'En la hipoteca, la escritura lleva tus datos personales y los de los avalistas y, si hay un seguro de vida vinculado, puede llevar datos de salud. Por eso también te pedimos tu consentimiento explícito antes de subirla, con la misma base jurídica. Quien sube los documentos no puede consentir por otras personas: sus datos se tratan por interés legítimo (art. 6.1.f del RGPD), solo mientras el modelo lee, y ni se copian ni se guardan. Si aparecen datos de salud de otra persona, el modelo tampoco los copia. El modelo tiene orden de no copiar esos datos; nada se guarda.',
  'privacy.mortgage.tracked_documents': 'Al leer documentos de la hipoteca',
  'privacy.mortgage.tracked_documents_what':
    'La lectura de la escritura y de las facturas no envía ningún aviso. Al descargar, si es el informe, la carta que pide la documentación de la hipoteca o la que pide revisar los importes y, de una carta, si rellenaste ninguno, alguno o todos sus datos, nunca cuáles. Nunca nada de lo que ponen los documentos ni de lo que escribes en las cartas.',
  'legal_notice.mortgage': 'La revisión de los gastos y las comisiones de tu hipoteca',
  'legal_notice.mortgage.does':
    'Para la hipoteca de una persona sobre su vivienda, separa los gastos de la constitución que la Ley 5/2019 pone a cargo del banco en las escrituras desde el 16-06-2019, y el impuesto desde el 10-11-2018, de lo que corresponde según el reparto que aplica el Tribunal Supremo a las anteriores, sin sumarlos nunca; comprueba si lo cobrado por amortizar o por pasar a tipo fijo pasa del tope legal, y dice qué han dicho la ley y los tribunales de las cláusulas de la escritura, con su fuente y su fecha. Cada resultado lleva la norma o el criterio del que sale.',
  'legal_notice.mortgage.does_not':
    'No valora si las cláusulas de tu escritura son transparentes ni su abusividad, no calcula lo que supusieron una cláusula suelo o el IRPH en tus cuotas y no dice si en tu caso ha pasado algún plazo. No enlaza a despachos. No pide nombre, DNI ni domicilio. Informa sobre la ley y no es asesoramiento jurídico.',
  'legal_notice.mortgage.beta':
    'Es una sección en pruebas: puede tener errores mientras se revisa con casos reales. Si ves una cifra que no cuadra con la ley, puedes escribir a',
  'legal_notice.mortgage.pass':
    'En la revisión de la hipoteca, el mismo pase permite descargar un informe en PDF y, si la revisión tiene importes que fija la ley, la carta que pide al banco que los revise, también generados en tu dispositivo. Se ofrece solo si algún gasto o comisión tiene cifra. La carta que pide la documentación de la hipoteca se descarga gratis. El pase vale para cualquier revisión durante sus {dias} días.',
  'insurance.title': 'Fechas de tu seguro: renovación y desistimiento',
  'insurance.description':
    'Con las fechas de tu seguro de hogar o de coche: último día para decir que no lo renuevas, si el aviso de cambios llegó a tiempo y plazo para desistir.',
  'insurance.h1': 'Las fechas de tu seguro de hogar o de coche',
  'insurance.lead':
    'Hasta cuándo puedes comunicar que no renuevas tu póliza, si el aviso de cambios llegó con la antelación que pide la ley y, si la contrataste a distancia, hasta cuándo puedes desistir. Solo fechas: no valora el precio ni las coberturas.',
  'insurance.beta': 'Beta',
  'insurance.beta_note':
    'Sección en pruebas. Las fechas salen de lo que escribes y de la ley; lo que diga tu póliza también cuenta.',
  'insurance.no_js':
    'La revisión necesita JavaScript. Se hace entera en tu dispositivo y lo que escribes no sale de él.',
  'insurance.reviewed': 'Revisado el {fecha}',
  'insurance.documents.start_help':
    'Puedes subir tu póliza y el aviso de renovación para rellenar los datos con lo que se lea en ellos, o escribirlos tú. Antes de revisar nada, confirmas cada dato.',
  'insurance.documents.upload': 'Sube tu póliza y, si lo tienes, el aviso de renovación',
  'insurance.documents.files_hint':
    'Las condiciones particulares de tu póliza o su recibo y, si lo tienes, el aviso de renovación o de cambios, en el orden que sea. Hasta 25 fotos o páginas de PDF en total. Las fotos y las páginas de los PDF se convierten en imágenes en tu dispositivo antes de enviarse.',
  'insurance.documents.consent':
    'Doy mi consentimiento explícito para que una IA lea estos documentos y rellene el formulario. Sé que pueden incluir datos personales, como nombres, DNI, direcciones, matrículas o números de cuenta. Se leen en la Unión Europea y no se guardan.',
  'insurance.form_aria': 'Revisión de las fechas de tu seguro',
  'insurance.app_name': 'Revisión de las fechas de tu seguro',
  'insurance.guide.title': 'Qué dice la ley de las fechas de tu seguro',
  'insurance.guide.lead':
    'Hasta cuándo puedes decir que no renuevas, con cuánta antelación te tienen que avisar de cambios y cuándo puedes desistir, con el artículo del que sale cada fecha. Y qué pasa si aseguras por menos de lo que vale.',
  'insurance.guide.sources': 'Fuentes',
  'insurance.guide.source_lcs': 'Ley 50/1980',
  'insurance.guide.source_law22_2007': 'Ley 22/2007',
  'insurance.guide.source_rdl44': 'Real Decreto-ley 44/2026',
  'insurance.guide.who': 'Quién está detrás',
  'insurance.guide.rules': 'Normas',
  'insurance.guide.faq': 'Preguntas frecuentes',
  'insurance.guide.non_renewal.title': 'Decir que no renuevas',
  'insurance.guide.non_renewal.p1':
    'Si tu póliza se renueva sola cada año, puedes oponerte a que se prorrogue. La ley pide comunicarlo por escrito a la aseguradora con al menos un mes de antelación al final del periodo en curso (art. 22.2 de la Ley de Contrato de Seguro, en su redacción vigente desde el 01-01-2016).',
  'insurance.guide.non_renewal.p2':
    'No está aclarado si basta con enviar tu escrito ese último día o si tiene que haber llegado, así que la revisión te da el día en que debe haber llegado. Si el mes anterior al vencimiento no tiene ese mismo día, se toma su último día: ninguna norma resuelve ese caso al contar hacia atrás, así que es una interpretación y se da el día más temprano.',
  'insurance.guide.change_notice.title': 'El aviso de cambios',
  'insurance.guide.change_notice.p1':
    'La aseguradora tiene que comunicarte cualquier modificación del contrato con al menos dos meses de antelación al final del periodo en curso (art. 22.3). La revisión te dice con cuántos días de antelación te llegó el aviso y, como dato, cuánto sube o baja la prima.',
  'insurance.guide.change_notice.p2':
    'Qué consecuencia tiene un aviso que llega tarde no se dice aquí: no se ha encontrado en una fuente oficial. Y si lo único que cambia es la prima, no se afirma si eso cuenta como modificación del contrato a estos efectos.',
  'insurance.guide.withdrawal.title': 'Desistir de un seguro contratado a distancia',
  'insurance.guide.withdrawal.p1':
    'Si contrataste el seguro por internet o por teléfono sin ver a nadie, tienes 14 días naturales para desistir, desde que lo contrataste o, si recibiste las condiciones del contrato después, desde ese día (art. 10.1 de la Ley 22/2007). En los contratados desde el 25-01-2027 lo dice el art. 108 ter de la Ley General para la Defensa de los Consumidores y Usuarios, con el mismo plazo: si no te dan las condiciones, acaba a los 12 meses y 14 días, salvo que no te informaran de que podías desistir.',
  'insurance.guide.withdrawal.p2':
    'La ley deja fuera los seguros con los que cumples una obligación de asegurarte, como el seguro obligatorio del coche. Un seguro de hogar que te pide tu hipoteca también cumple una (art. 8 de la Ley 2/1981). La ley no aclara si se puede desistir solo de las coberturas voluntarias de esas pólizas: en esos casos la revisión no da una fecha.',
  'insurance.guide.proportional.title': 'Asegurar por menos o por más de lo que vale',
  'insurance.guide.proportional.p1':
    'Si la suma asegurada es menor que lo que vale lo asegurado, la aseguradora paga el daño en la misma proporción, salvo que la póliza lo excluya (art. 30). Por ejemplo, una vivienda que vale 200.000 € asegurada por 150.000 €: ante un daño de 20.000 €, la aseguradora paga 15.000 €.',
  'insurance.guide.proportional.p2':
    'Si la suma asegurada supera mucho lo que vale lo asegurado, cualquiera de las partes puede pedir que se reduzca, junto con la prima; y en un siniestro se paga el daño que hubo (art. 31).',
  'insurance.guide.policy.title': 'Lo que declaras y lo que dice la póliza',
  'insurance.guide.policy.p1':
    'Antes de contratar, la ley te pide declarar lo que te pregunta la aseguradora en su cuestionario y que conozcas; lo que el cuestionario no pregunta no tienes el deber de declararlo (art. 10).',
  'insurance.guide.policy.p2':
    'Si la póliza no coincide con lo que pediste o con lo que acordaste, la ley da un mes desde que te la entregan para pedir a la aseguradora que lo corrija; pasado ese mes, vale lo que dice la póliza (art. 8).',
  'insurance.guide.channels.title': 'Dónde informarte gratis',
  'insurance.guide.unchecked.title': 'Lo que la revisión no mira',
  'insurance.faq.non_renewal': '¿Hasta cuándo puedo decir que no renuevo mi seguro?',
  'insurance.faq.non_renewal_answer':
    'La ley pide comunicarlo por escrito a la aseguradora con al menos un mes de antelación al final del periodo en curso (art. 22.2 de la Ley de Contrato de Seguro). Como la ley no aclara si basta con enviarlo ese día, la revisión cuenta con que el escrito tiene que haber llegado para entonces. La revisión calcula ese último día con el vencimiento de tu póliza.',
  'insurance.faq.change_notice':
    '¿Con cuánta antelación me tienen que avisar de un cambio en la póliza?',
  'insurance.faq.change_notice_answer':
    'La aseguradora tiene que comunicarte cualquier modificación del contrato con al menos dos meses de antelación al final del periodo en curso (art. 22.3 de la Ley de Contrato de Seguro). Qué consecuencia tiene un aviso que llega tarde no se dice aquí: no se ha encontrado en una fuente oficial.',
  'insurance.faq.withdrawal': '¿Puedo desistir de un seguro contratado por internet?',
  'insurance.faq.withdrawal_answer':
    'Si lo contrataste por internet o por teléfono sin ver a nadie, tienes 14 días naturales desde que lo contrataste o, si recibiste las condiciones del contrato después, desde ese día; en los seguros de vida son 30 días (art. 10.1 de la Ley 22/2007). No vale para los seguros con los que cumples una obligación de asegurarte, como el seguro obligatorio del coche. En los contratados desde el 25-01-2027, los 14 días están en el art. 108 ter de la Ley General para la Defensa de los Consumidores y Usuarios.',
  'insurance.faq.proportional_rule': '¿Qué pasa si aseguro mi casa por menos de lo que vale?',
  'insurance.faq.proportional_rule_answer':
    'La aseguradora paga el daño en la misma proporción que hay entre la suma asegurada y lo que vale lo asegurado, salvo que la póliza lo excluya (art. 30 de la Ley de Contrato de Seguro). Por ejemplo, una vivienda que vale 200.000 € asegurada por 150.000 €: ante un daño de 20.000 €, la aseguradora paga 15.000 €.',
  'insurance.faq.questionnaire': '¿Qué tengo que declarar al contratar un seguro?',
  'insurance.faq.questionnaire_answer':
    'Lo que te pregunta la aseguradora en su cuestionario y que conozcas; lo que el cuestionario no pregunta no tienes el deber de declararlo (art. 10 de la Ley de Contrato de Seguro).',
  'insurance.faq.data': '¿Qué pasa con los datos que escribo?',
  'insurance.faq.data_answer':
    'Todo se calcula en tu dispositivo: lo que escribes no sale de él ni se guarda. La revisión no pide tu nombre, tu DNI ni tu número de póliza. De tu visita solo se mide, sin cookies, por qué hojas pasas y el resultado en códigos de una lista cerrada, nunca tus fechas, tus primas ni el nombre de la aseguradora.',
  'insurance.tab.poliza': 'Póliza',
  'insurance.tab.contratacion': 'Contratación',
  'insurance.tab.renovacion': 'Renovación',
  'insurance.tab.resultado': 'Resultado',
  'insurance.answer.yes': 'Sí',
  'insurance.answer.no': 'No',
  'insurance.answer.unknown': 'No lo sé',

  'insurance.policy.question': 'Tu póliza',
  'insurance.policy.help': 'Ten a mano la póliza o el último recibo.',
  'insurance.policy.line': '¿Qué seguro es?',
  'insurance.policy.line.home': 'Hogar',
  'insurance.policy.line.car': 'Coche',
  'insurance.policy.line.life': 'Vida',
  'insurance.policy.line.health': 'Salud',
  'insurance.policy.line.funeral': 'Decesos',
  'insurance.policy.line.other': 'Otro',
  'insurance.policy.car_cover': '¿Qué cubre tu seguro de coche?',
  'insurance.policy.car_cover.compulsory_only': 'Solo el seguro obligatorio',
  'insurance.policy.car_cover.with_voluntary':
    'También coberturas voluntarias, como daños propios, lunas o robo',
  'insurance.policy.mortgage': '¿La pide tu hipoteca?',
  'insurance.policy.mortgage_hint':
    'Si tienes una hipoteca sobre esta vivienda y el préstamo te pide asegurarla.',
  'insurance.policy.renews': '¿Se renueva sola cada año?',
  'insurance.policy.renews_hint': 'Lo pone la póliza, en su duración o en su prórroga.',
  'insurance.policy.expires': 'Día en que vence según tu póliza',
  'insurance.policy.expires_hint':
    'Escribe el día que figura en la póliza como vencimiento, tal cual.',

  'insurance.cover.question': 'Más sobre tu póliza',
  'insurance.expiry.question': 'Cuándo vence',
  'insurance.terms.question': 'Las condiciones del contrato',
  'insurance.premiums.question': 'La prima',
  'insurance.changes.question': 'Otros cambios',

  'insurance.contracting.question': 'Cómo la contrataste',
  'insurance.contracting.distance': '¿La contrataste por internet o por teléfono sin ver a nadie?',
  'insurance.contracting.distance_hint':
    'Puede darte 14 días naturales para desistir, según el seguro.',
  'insurance.contracting.concluded': '¿Cuándo la contrataste?',
  'insurance.contracting.concluded_hint': 'No el día en que empezó a cubrirte.',
  'insurance.contracting.received': '¿Has recibido las condiciones del contrato?',
  'insurance.contracting.received_hint':
    'La póliza con sus condiciones, en papel o por correo electrónico.',
  'insurance.contracting.received_on': 'Día en que las recibiste',
  'insurance.contracting.received_on_hint': 'Si no lo sabes, déjalo en blanco.',

  'insurance.renewal.question': 'El aviso de renovación',
  'insurance.renewal.has_notice': '¿Te ha llegado el aviso de renovación de la aseguradora?',
  'insurance.renewal.has_notice_hint':
    'La carta o el correo con la prima o las condiciones del periodo siguiente.',
  'insurance.renewal.received_on': 'Día en que te llegó el aviso',
  'insurance.renewal.previous': 'Prima del periodo que acaba',
  'insurance.renewal.previous_hint':
    'En euros, el total del año, por ejemplo 300,00. Si no la tienes, déjala en blanco.',
  'insurance.renewal.next': 'Prima del periodo siguiente',
  'insurance.renewal.next_hint': 'La que dice el aviso. Si no la dice, déjala en blanco.',
  'insurance.renewal.changes':
    '¿El aviso cambia algo además del precio, como coberturas o franquicias?',

  'insurance.result.title': 'Resultado',
  'insurance.result.out_of_scope': 'Fuera de esta revisión',
  'insurance.result.information': 'Para que lo sepas',
  'insurance.result.unchecked': 'Lo que esta revisión no mira',
  'insurance.result.rules': 'Normas',
  'insurance.result.how': 'Cómo se calcula',
  'insurance.result.channels': 'Dónde informarte gratis',
  'insurance.result.channels_dgsfp':
    'La Dirección General de Seguros y Fondos de Pensiones, que supervisa a las aseguradoras.',
  'insurance.result.channels_service':
    'El Servicio de Reclamaciones de la Dirección General de Seguros y Fondos de Pensiones.',
  'insurance.result.channels_consumer':
    'Las oficinas municipales de información al consumidor (OMIC) y los servicios de consumo de tu comunidad autónoma.',
  'insurance.result.restart': 'Empezar de nuevo',
  'insurance.pass.title': 'El informe y la carta',
  'insurance.pass.text':
    'Con tu pase descargas el informe de esta revisión en PDF. La carta para comunicar que no renuevas es gratis. Se generan en tu dispositivo.',
  'insurance.pass.download_non_renewal_letter':
    'Descargar la carta para comunicar que no renuevas (PDF, gratis)',
  'insurance.pass.letter_note':
    'La carta es una plantilla. Se descarga en tu dispositivo y no se envía desde aquí: usarla o no, y cómo, es decisión tuya. El último día para que llegue a la aseguradora es el que ves arriba, con sus notas.',
  'insurance.letters.title': 'Carta que puedes descargar gratis',
  'insurance.letters.text':
    'Mientras sigues a tiempo, puedes descargar gratis una carta para comunicar a tu aseguradora que no renuevas tu póliza. Se genera en tu dispositivo.',
  'insurance.letter.legend': 'Tus datos para la carta (opcional)',
  'insurance.letter.id': 'DNI o NIE (opcional)',
  'insurance.letter.company': 'Aseguradora',
  'insurance.letter.reference': 'Número de póliza',
  'insurance.letter.privacy':
    'Estos datos solo se usan para rellenar la carta en tu dispositivo; no se envían ni se guardan.',

  'client.insurance.result.lead':
    'Cada fecha, con la cuenta que lleva a ella y la norma en que se apoya. Los días que quedan se cuentan desde hoy.',
  'client.insurance.result.lead_out_of_scope':
    'Esta póliza queda fuera de lo que revisa esta página.',
  'client.insurance.unit.day_one': '{n} día',
  'client.insurance.unit.day_many': '{n} días',

  'client.insurance.item.non_renewal': 'Comunicar que no renuevas',
  'client.insurance.item.change_notice': 'Aviso de cambios antes del vencimiento',
  'client.insurance.item.premium': 'Prima del periodo siguiente',
  'client.insurance.documents.mark_derived':
    'Sale de lo leído en tus documentos · confianza {nivel}',
  'client.insurance.documents.quote.renews':
    'Lo que dice tu póliza sobre su duración y su prórroga',
  'client.insurance.documents.quote.changes': 'Lo que dice el aviso que cambia',
  'client.insurance.documents.quote_note':
    'Copiado tal cual del documento: compáralo con lo que marcas aquí.',
  'client.insurance.documents.notice_date':
    'La fecha del aviso es la que lleva el documento. Si te llegó otro día, pon el día en que lo recibiste, que es lo que pregunta la hoja.',
  'client.insurance.documents.check.expiry_before_effect':
    'La fecha de vencimiento leída es anterior a la de efecto: revisa las dos.',
  'client.insurance.documents.check.notice_after_expiry':
    'El aviso leído tiene una fecha posterior al vencimiento: revisa las dos fechas.',
  'client.insurance.documents.check.premium_parts_do_not_sum':
    'La prima neta, los recargos y los impuestos leídos no suman la prima total: revisa esas cifras.',
  'client.insurance.item.distance_withdrawal': 'Desistir de un seguro contratado a distancia',
  'client.insurance.item.distance_withdrawal_compulsory': 'Desistir: seguro obligatorio del coche',
  'client.insurance.item.distance_withdrawal_voluntary':
    'Desistir: coberturas voluntarias del coche',

  'client.insurance.status.open': 'Abierto hasta el {fecha} ({dias} desde hoy)',
  'client.insurance.status.open_today': 'Hoy es el último día ({fecha})',
  'client.insurance.status.ended': 'El plazo terminó el {fecha}',
  'client.insurance.status.not_started': 'El plazo aún no ha empezado',
  'client.insurance.status.not_applicable': 'No aplica',
  'client.insurance.status.review_it': 'Para revisar',
  'client.insurance.status.not_entered': 'No lo has metido',
  'client.insurance.status.on_time': 'Llegó con al menos dos meses de antelación',
  'client.insurance.status.late': 'Llegó con {days} de antelación: la ley pide al menos dos meses',
  'client.insurance.status.next_only': 'Falta la prima del periodo que acaba para comparar',
  'client.insurance.status.up': 'Tu prima sube un {percent} ({difference})',
  'client.insurance.status.same': 'Tu prima no cambia',
  'client.insurance.status.down': 'Tu prima baja un {percent} ({difference})',
  'client.insurance.status.out_of_scope': 'Esta revisión no cubre esta póliza',

  'client.insurance.calculation.item.not_entered':
    'No has metido este dato, así que no se calcula.',
  'client.insurance.calculation.non_renewal.last_day':
    'Tu póliza vence el {expiry}. La ley pide comunicar por escrito que no la renuevas con al menos un mes de antelación: el último día es el {day}.',
  'client.insurance.calculation.non_renewal.days_left': 'Es dentro de {days}.',
  'client.insurance.calculation.non_renewal.days_left_today': 'Hoy es ese último día.',
  'client.insurance.calculation.non_renewal.ended': 'Ese plazo terminó el {day}.',
  'client.insurance.calculation.non_renewal.arrive_by':
    'La revisión cuenta con que el escrito tiene que llegar a la aseguradora como tarde el {day}: la ley no aclara si basta con enviarlo ese día.',
  'client.insurance.calculation.non_renewal.midnight':
    'Si tu póliza vence a las 00:00 h de ese día, se puede leer que el periodo acaba el día anterior, y el plazo tendría un día menos. La póliza tiene que decir el día y la hora en que terminan sus efectos (art. 8 de la Ley de Contrato de Seguro), pero ninguna norma dice cómo se cuenta este caso: es una interpretación.',
  'client.insurance.calculation.non_renewal.month_end':
    'El mes anterior al vencimiento no tiene ese mismo día, así que se toma su último día. Ninguna norma resuelve este caso al contar hacia atrás: es una interpretación, y por eso se da el día más temprano.',
  'client.insurance.calculation.non_renewal.extension_assumed':
    'Como no sabes si tu póliza se renueva sola, se calcula como si lo hiciera; lo dice tu póliza.',
  'client.insurance.calculation.non_renewal.no_extension':
    'Tu póliza no se renueva sola: termina en su fecha y no hay renovación a la que oponerse.',
  'client.insurance.calculation.change_notice.deadline':
    'La aseguradora tiene que comunicarte cualquier modificación del contrato con dos meses de antelación al vencimiento: como tarde el {day}.',
  'client.insurance.calculation.change_notice.on_time':
    'El aviso te llegó el {received}, {days} antes del vencimiento.',
  'client.insurance.calculation.change_notice.late':
    'El aviso te llegó el {received}, {days} antes del vencimiento: menos de los dos meses que pide la ley.',
  'client.insurance.calculation.change_notice.month_end':
    'Dos meses antes del vencimiento no hay ese mismo día, así que se toma el último día de ese mes. Ninguna norma resuelve este caso al contar hacia atrás: es una interpretación.',
  'client.insurance.calculation.change_notice.any_change':
    'La ley habla de cualquier modificación del contrato. Qué consecuencia tiene un aviso que llega tarde no se dice aquí: no se ha encontrado en una fuente oficial.',
  'client.insurance.calculation.change_notice.premium_only':
    'Si lo único que cambia es la prima, aquí no se afirma si eso cuenta como modificación del contrato a estos efectos.',
  'client.insurance.calculation.premium.next_only':
    'La prima del periodo siguiente es {next}. Para ver cuánto cambia hace falta la del periodo que acaba, que está en tu último recibo.',
  'client.insurance.calculation.premium.up':
    'Pasas de {previous} a {next}: {difference} más, un {percent} más. Es un dato: no dice si el precio es alto o bajo.',
  'client.insurance.calculation.premium.same': 'La prima sigue en {previous}.',
  'client.insurance.calculation.premium.down':
    'Pasas de {previous} a {next}: {difference} menos, un {percent} menos.',
  'client.insurance.calculation.withdrawal.not_distance':
    'No la contrataste a distancia, así que este plazo de 14 días no aplica.',
  'client.insurance.calculation.withdrawal.channel_unknown':
    'Sin saber si la contrataste a distancia no se puede decir si tienes este plazo. Si fue por internet o por teléfono sin ver a nadie, son 14 días naturales.',
  'client.insurance.calculation.withdrawal.before_law':
    'La contrataste antes del 12-10-2007, cuando entró en vigor la ley de servicios financieros a distancia: este plazo no aplica.',
  'client.insurance.calculation.withdrawal.start':
    'Son 14 días naturales, contados desde el {day}, el día en que la contrataste, sin contar ese día.',
  'client.insurance.calculation.withdrawal.start_on_terms':
    'Son 14 días naturales desde que recibes las condiciones del contrato: como llegaron después de contratarla, se cuentan desde el {day}, sin contar ese día.',
  'client.insurance.calculation.withdrawal.receipt_unknown':
    'No has metido el día en que recibiste las condiciones del contrato, así que se cuenta desde el día en que la contrataste; si las recibiste después, el plazo acaba más tarde.',
  'client.insurance.calculation.withdrawal.days_left':
    'El último día es el {day}, dentro de {days}.',
  'client.insurance.calculation.withdrawal.days_left_today': 'Hoy, {day}, es el último día.',
  'client.insurance.calculation.withdrawal.ended': 'El plazo terminó el {day}.',
  'client.insurance.calculation.withdrawal.not_started':
    'Son 14 días naturales desde que recibes las condiciones del contrato. Como aún no las has recibido, el plazo aún no ha empezado.',
  'client.insurance.calculation.withdrawal.limit':
    'En cualquier caso, acaba el {day}, 12 meses y 14 días después de contratarla, salvo que no te informaran de que podías desistir.',
  'client.insurance.calculation.withdrawal.limit_passed':
    'El límite de 12 meses y 14 días desde que la contrataste pasó el {day}. Solo podrías desistir aún si no te informaron de que tenías ese derecho, y eso no se pregunta aquí.',
  'client.insurance.calculation.withdrawal.compulsory_excluded':
    'La ley deja fuera del desistimiento los seguros con los que cumples una obligación de asegurarte, como el seguro obligatorio del coche.',
  'client.insurance.calculation.withdrawal.voluntary_unverified':
    'Tu póliza incluye también coberturas voluntarias. No está comprobado en una fuente oficial si se puede desistir solo de ellas, así que no se da una fecha.',
  'client.insurance.calculation.withdrawal.mortgage_duty':
    'Si tu hipoteca te pide asegurar la vivienda, este seguro cumple una obligación de asegurarte: los bienes hipotecados tienen que estar asegurados contra daños (art. 8 de la Ley 2/1981). La ley deja fuera del desistimiento los seguros con los que cumples una obligación así, pero no dice si eso alcanza a toda la póliza o solo a esa cobertura, así que no se da una fecha.',
  'client.insurance.calculation.information.policy_correction':
    'Si la póliza no coincide con lo que pediste o con lo que acordaste, la ley da un mes desde que te la entregan para pedir a la aseguradora que lo corrija; pasado ese mes, vale lo que dice la póliza.',
  'client.insurance.calculation.information.policy_correction.until':
    'Con tus fechas, ese mes llega hasta el {day}.',
  'client.insurance.calculation.information.policy_correction.no_policy':
    'El mes empieza a contar cuando recibes la póliza.',
  'client.insurance.calculation.information.policy_correction.delivery_unknown':
    'Sin el día en que recibiste la póliza no se puede dar una fecha: el mes se cuenta desde ese día.',
  'client.insurance.calculation.information.questionnaire':
    'Antes de contratar, la ley te pide declarar lo que te pregunta la aseguradora en su cuestionario y que conozcas. Lo que el cuestionario no pregunta no tienes el deber de declararlo.',
  'client.insurance.calculation.information.proportional_rule':
    'Si la suma asegurada es menor que lo que vale lo asegurado, la aseguradora paga el daño en la misma proporción, salvo que la póliza lo excluya.',
  'client.insurance.calculation.information.proportional_rule.example':
    'Por ejemplo, una vivienda que vale {value} asegurada por {insured}: ante un daño de {damage}, la aseguradora paga {paid}.',
  'client.insurance.calculation.information.overinsurance':
    'Si la suma asegurada supera mucho lo que vale lo asegurado, cualquiera de las partes puede pedir que se reduzca, junto con la prima; y en un siniestro se paga el daño que hubo.',
  'client.insurance.calculation.information.out_of_scope.life':
    'Esta revisión es solo para seguros de hogar y de coche; los seguros de vida tienen reglas propias que aquí no se calculan.',
  'client.insurance.calculation.information.out_of_scope.health':
    'Esta revisión es solo para seguros de hogar y de coche; los seguros de salud tienen reglas propias que aquí no se calculan.',
  'client.insurance.calculation.information.out_of_scope.funeral':
    'Esta revisión es solo para seguros de hogar y de coche; los seguros de decesos tienen reglas propias que aquí no se calculan.',
  'client.insurance.calculation.information.out_of_scope.other_line':
    'Esta revisión es solo para seguros de hogar y de coche.',
  'client.insurance.calculation.information.out_of_scope.before_2016':
    'Los plazos de aviso de tu póliza caían antes del 01-01-2016, cuando empezaron los que se calculan aquí; antes regían otros.',

  'client.insurance.info.policy_correction': 'Si la póliza no coincide con lo acordado',
  'client.insurance.info.questionnaire': 'Lo que declaras al contratar',
  'client.insurance.info.proportional_rule': 'Si aseguras por menos de lo que vale',
  'client.insurance.info.overinsurance': 'Si aseguras por más de lo que vale',
  'client.insurance.info.out_of_scope': 'Por qué no se calcula',

  'client.insurance.unchecked.clause_transparency':
    'Si las cláusulas de tu póliza son claras y válidas',
  'client.insurance.unchecked.premium_price': 'Si el precio de tu seguro es caro o barato',
  'client.insurance.unchecked.insured_value':
    'Si la suma asegurada se ajusta a lo que valen tu casa o tu coche',
  'client.insurance.unchecked.claims': 'Cómo se valora un siniestro',

  'client.insurance.norm.in_force': 'en vigor',
  'client.insurance.norm.pending_validation': 'pendiente de convalidación',
  'client.insurance.norm.repealed': 'derogada el {fecha}',
  'client.insurance.source.since': 'con efectos desde el {desde}',
  'client.insurance.source.between': 'con efectos del {desde} al {hasta}',
  'client.insurance.answer.yes': 'Sí',
  'client.insurance.answer.no': 'No',
  'client.insurance.answer.unknown': 'No lo sé',

  'client.insurance.letter.title': 'Comunicación de que no prorrogo mi póliza',
  'client.insurance.letter.insurer': 'Aseguradora',
  'client.insurance.letter.reference': 'Número de póliza',
  'client.insurance.letter.body_home':
    'Te comunico que no deseo prorrogar mi póliza de seguro de hogar, cuyo periodo en curso vence el {vencimiento}.',
  'client.insurance.letter.body_car':
    'Te comunico que no deseo prorrogar mi póliza de seguro del coche, cuyo periodo en curso vence el {vencimiento}.',
  'client.insurance.letter.rule':
    'Lo hago por escrito, como prevé la {cita}, que pide comunicarlo con al menos un mes de antelación a la conclusión del periodo en curso.',
  'client.insurance.letter.confirm': 'Te pido que me confirmes por escrito que la has recibido.',
  'client.insurance.letter.regards': 'Un saludo.',
  'client.insurance.letter.filename': 'eslojusto-carta-no-renovacion-seguro.pdf',

  'client.insurance.report.title': 'Revisión de las fechas de tu seguro',
  'client.insurance.report.intro':
    'Este informe recoge las fechas de tu póliza que marca la ley, con los datos que confirmaste en la revisión: hasta cuándo puedes comunicar que no renuevas, con cuánta antelación llegó el aviso de cambios y el plazo para desistir si la contrataste a distancia. Informa sobre la ley y no es asesoramiento jurídico.',
  'client.insurance.report.footer':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Normas según su estado el {fecha}.',
  'client.insurance.report.filename': 'eslojusto-informe-seguro.pdf',
  'client.insurance.report.your_data': 'Tus datos',
  'client.insurance.report.line': 'Tipo de seguro',
  'client.insurance.report.line.home': 'Hogar',
  'client.insurance.report.line.car': 'Coche',
  'client.insurance.report.line.life': 'Vida',
  'client.insurance.report.line.health': 'Salud',
  'client.insurance.report.line.funeral': 'Decesos',
  'client.insurance.report.line.other': 'Otro',
  'client.insurance.report.expires': 'Vencimiento del periodo en curso',
  'client.insurance.report.renews': 'Se renueva sola',
  'client.insurance.report.distance': 'Contratada a distancia',
  'client.insurance.report.concluded': 'Cuando la contrataste',
  'client.insurance.report.notice': 'Aviso de renovación recibido el',
  'client.insurance.report.previous': 'Prima anterior',
  'client.insurance.report.next': 'Prima nueva',
  'client.insurance.report.items': 'Fecha por fecha',
  'client.insurance.report.norms': 'Las normas y su estado',
  'client.insurance.report.information': 'Para que lo tengas en cuenta',
  'client.insurance.report.unchecked': 'Lo que esta revisión no comprueba',

  'client.insurance.error.missing_value': 'Falta este dato',
  'client.insurance.error.missing_choice': 'Elige una respuesta',
  'client.insurance.error.invalid_date': 'La fecha no es válida',
  'client.insurance.error.invalid_amount': 'No se entiende la cifra: escríbela como 1.234,56',
  'client.insurance.error.too_far_ahead': 'Esa fecha está a más de dos años de hoy',
  'client.insurance.error.in_future': 'Esa fecha aún no ha llegado',
  'client.insurance.error.after_expiry': 'Esa fecha es posterior al vencimiento',
  'client.insurance.error.before_concluded': 'Esa fecha es anterior al día en que la contrataste',
  'client.insurance.error.amount_range': 'Escribe una cifra mayor que 0',

  'credit.title': 'Comprueba la TAE de tu préstamo o tu tarjeta',
  'credit.description':
    'La TAE que sale de las cifras de tu contrato, frente al tipo medio del Banco de España, el tope por devolverlo antes y el plazo para desistir.',
  'credit.h1': 'La TAE y los plazos de tu préstamo o tu tarjeta',
  'credit.lead':
    'Con las cifras de tu contrato: qué TAE sale de ellas, cómo queda frente al tipo medio que publica el Banco de España, si lo que te cobraron por devolverlo antes pasa del tope de la ley y hasta cuándo puedes desistir. Para préstamos personales, financiación de coches y tarjetas revolving.',
  'credit.beta': 'Beta',
  'credit.beta_note':
    'Sección en pruebas. Las cifras salen de lo que escribes y de la ley; lo que diga tu contrato también cuenta.',
  'credit.no_js':
    'La revisión necesita JavaScript. Se hace entera en tu dispositivo y lo que escribes no sale de él.',
  'credit.reviewed': 'Revisado el {fecha}',
  'credit.documents.start_help':
    'Puedes subir tu contrato y los demás papeles del crédito para rellenar los datos con lo que se lea en ellos, o escribirlos tú. Antes de revisar nada, confirmas cada dato.',
  'credit.documents.upload':
    'Sube tu contrato y, si los tienes, la información previa, el cuadro de amortización, la liquidación de la amortización o un extracto',
  'credit.documents.files_hint':
    'El contrato y, si los tienes, la información normalizada europea (INE), el cuadro de amortización, la liquidación de una amortización anticipada o los extractos de la tarjeta, en el orden que sea. Hasta 25 fotos o páginas de PDF en total. Las fotos y las páginas de los PDF se convierten en imágenes en tu dispositivo antes de enviarse.',
  'credit.documents.consent':
    'Doy mi consentimiento explícito para que una IA lea estos documentos y rellene el formulario. Sé que pueden incluir datos personales, como nombres, DNI o números de cuenta, y, si hay un seguro vinculado, datos de salud. Se leen en la Unión Europea y no se guardan.',
  'credit.form_aria': 'Revisión de tu préstamo o tu tarjeta',
  'credit.app_name': 'Revisión de la TAE y los plazos de tu crédito',
  'credit.guide.title': 'Qué dice la ley de tu préstamo o tu tarjeta',
  'credit.guide.lead':
    'Qué es la TAE, qué tiene que decir tu contrato, cuánto tiempo tienes para desistir y qué te pueden cobrar si lo devuelves antes, con la norma de la que sale cada cosa. Y qué es el tipo medio del Banco de España con el que se compara tu interés.',
  'credit.guide.sources': 'Fuentes',
  'credit.guide.source_lcc': 'Ley 16/2011',
  'credit.guide.source_rdl44': 'Real Decreto-ley 44/2026',
  'credit.guide.source_bde': 'Banco de España, cuadro 19.4',
  'credit.guide.who': 'Quién está detrás',
  'credit.guide.rules': 'Normas y criterios',
  'credit.guide.faq': 'Preguntas frecuentes',
  'credit.guide.case_law': 'criterio del Tribunal Supremo',
  'credit.guide.case_law_unverified':
    'criterio del Tribunal Supremo, sin comprobar en el texto de la sentencia',
  'credit.guide.official_data': 'dato oficial',
  'credit.guide.apr.title': 'Qué es la TAE y qué entra en ella',
  'credit.guide.apr.p1':
    'La TAE, la tasa anual equivalente, expresa en un porcentaje anual el coste total del crédito: los intereses, las comisiones y gastos que pagas por él y la prima de un seguro cuando es obligatorio para obtenerlo. La ley fija cómo se calcula, con una fórmula y unos supuestos (art. 32 y anexo I de la Ley 16/2011).',
  'credit.guide.apr.p2':
    'La revisión la vuelve a calcular con las cifras de tu contrato y la compara con la que dice tu contrato, las dos redondeadas a un decimal con la regla del anexo I. Si falta algún gasto o seguro en lo que metes, la cifra cambia: por eso una TAE distinta se presenta como algo que revisar.',
  'credit.guide.apr.p3':
    'Si tu contrato no dice la TAE, la ley dice que tu obligación se reduce a pagar el interés legal en los plazos convenidos (art. 21.2). Si dice una TAE más baja que la que sale de sus cifras, la ley dice que sus consecuencias se modularán (art. 21.4). En ninguno de los dos casos se calcula aquí un importe.',
  'credit.guide.contract.title': 'Lo que tiene que decir tu contrato',
  'credit.guide.contract.p1':
    'La ley lista lo que tiene que decir un contrato de crédito al consumo, como el tipo de interés, la TAE, el importe total o el derecho a desistir (art. 16.2). Lo que pasa si falta alguna de esas menciones lo dice el art. 21.',
  'credit.guide.contract.p2':
    'Si financias una compra, como un coche, el contrato tiene que decir el bien y su precio al contado. Y puedes no financiar la compra y pagarla como acordaste con el vendedor (art. 26.3).',
  'credit.guide.withdrawal.title': 'Desistir del crédito en 14 días',
  'credit.guide.withdrawal.p1':
    'Tienes 14 días naturales para desistir del crédito sin tener que explicar por qué. Se cuentan desde el día en que lo contrataste o, si recibiste el contrato y su información después, desde ese día, sin contar el primero (art. 28 de la Ley 16/2011 y art. 5 del Código Civil).',
  'credit.guide.withdrawal.p2':
    'Basta con enviar tu comunicación como tarde el último día, en papel o en otro soporte duradero (art. 28.2). Si desistes, devuelves el capital y los intereses de los días que lo tuviste en 30 días como mucho, y los servicios accesorios ligados al crédito, como un seguro, quedan sin efecto.',
  'credit.guide.early.title': 'Devolverlo antes: el tope de la compensación',
  'credit.guide.early.p1':
    'Puedes devolver el crédito antes, en todo o en parte (art. 30.1). El prestamista puede cobrarte una compensación con un tope: el 1 % de lo que devuelves si quedaba más de un año hasta el final pactado, y el 0,5 % si quedaba un año o menos (art. 30.2). Nunca más que los intereses que quedaban por pagar (art. 30.5).',
  'credit.guide.early.p2':
    'No cabe compensación si el reembolso lo paga un seguro destinado a ello, ni en un periodo con interés variable (art. 30.3). El prestamista solo puede cobrar más que el tope si demuestra que el reembolso le hizo perder más (art. 30.4).',
  'credit.guide.early.p3':
    'Si tenías un seguro ligado al crédito, el art. 30.6 se ocupa de la parte de la prima que no se ha consumido. Lo que cobre un concesionario por perder un descuento por financiar no es la compensación del prestamista: la revisión no lo compara con el tope: depende de lo que diga tu contrato.',
  'credit.guide.indicator.title': 'El tipo medio del Banco de España',
  'credit.guide.indicator.p1':
    'El Banco de España publica cada mes el tipo medio de los créditos al consumo, según el periodo en que el tipo está fijado al principio, y el de las tarjetas revolving, cuya serie empieza en junio de 2010 (Boletín Estadístico, cuadro 19.4). Son tipos sin comisiones. La revisión compara tu TAE con el del mes en que lo contrataste y, si ese mes aún no está publicado, lo dice: nunca usa el mes anterior.',
  'credit.guide.indicator.p2':
    'La Ley de 23 de julio de 1908 sobre nulidad de los contratos de préstamos usurarios no fija ninguna cifra. Para las tarjetas revolving, el Tribunal Supremo toma como referencia una diferencia de más de 6 puntos porcentuales sobre el tipo medio y, para las anteriores a junio de 2010, el 19,32 % (STS 258/2023, de 15 de febrero, del Pleno). Es un criterio del tribunal, no una norma.',
  'credit.guide.indicator.p3':
    'Para las tarjetas que se comparan con el 19,32 % de 2010, entre 6 y 6,30 puntos el resultado queda en el borde: ese tipo no incluye comisiones y la STS 258/2023 estima que la TAE sería de 20 a 30 centésimas más. Para los préstamos personales y de coche, el Tribunal Supremo dice que ese umbral no se aplica directamente, pero puede tenerse en cuenta; en el caso que juzgó, con 8,51 puntos de diferencia, lo consideró notablemente superior al normal del dinero (STS 366/2026). Por eso la revisión da la diferencia en puntos sin compararla con ningún umbral.',
  'credit.guide.indicator.p4':
    'Es una referencia, no una conclusión: un juez valora además las circunstancias del caso. La revisión no calcula ningún importe por esta diferencia.',
  'credit.guide.revolving.title': 'Las tarjetas revolving',
  'credit.guide.revolving.p1':
    'Con una tarjeta revolving devuelves lo que gastas en cuotas mensuales, fijas o en un porcentaje de la deuda, y lo que devuelves vuelve a estar disponible. Los intereses se cobran sobre lo que debes: con una cuota baja, la deuda puede tardar años en bajar, o no bajar. La revisión te dice cuántos meses tardarías en pagarla sin nuevas compras.',
  'credit.guide.revolving.p2':
    'Para calcular su TAE, la ley supone que dispones de todo el límite y lo devuelves en un año, en 12 cuotas (anexo I, parte II). La orden de transparencia bancaria prevé que una tarjeta revolving informe al menos cada trimestre de lo que se debe, el tipo, la cuota y cuándo y por cuánto acabarías de pagarla (art. 33 quinquies), y que, si lo pides, te den en 5 días hábiles lo pagado y lo que se debe, con su desglose, y un cuadro de amortización (art. 33 sexies); no se ha comprobado a qué entidades y contratos anteriores llega.',
  'credit.guide.law_change.title': 'La ley cambia el 25-01-2027',
  'credit.guide.law_change.p1':
    'El Real Decreto-ley 44/2026, de contratos de créditos al consumo, ya está publicado y convalidado. Entra en vigor el 25-01-2027 y sustituye a la Ley 16/2011 en los contratos celebrados desde ese día; a los anteriores no se les aplica, salvo en lo que dicen sus disposiciones transitorias. Desde el 25-02-2027, los contratos nuevos tienen un tope general del 22 % TAE hasta que se apruebe el reglamento, y, desde la primera liquidación posterior a esa fecha, el interés anual de las tarjetas y líneas de crédito sin fecha de fin que ya tengas no podrá pasar del 22 %, salvo que el prestamista las cancele. La revisión aplica a cada contrato la ley de su fecha: la Ley 16/2011 a los celebrados del 25-09-2011, cuando entró en vigor, al 24-01-2027, y el Real Decreto-ley 44/2026 a los posteriores. Los demás apartados citan los artículos de la Ley 16/2011.',
  'credit.guide.law_change.p2':
    'En los contratos celebrados desde el 25-01-2027, si no te dan las condiciones, el plazo para desistir acaba a los 12 meses y 14 días, salvo que no te informaran de ese derecho (art. 44.2). No cabe compensación si devuelves el crédito entero y son menos de 500 € (art. 46.4.c), y el descuento que te quite un concesionario cuenta para el mismo tope que esa compensación (art. 46.7). La comisión de apertura, en lo que pasa de 150 €, se reduce en proporción al plazo si lo devuelves antes (disposición adicional sexta). Los créditos de menos de 200 € dejan de estar excluidos y los de más de 100.000 € quedan fuera, salvo para reformar una vivienda sin garantía sobre un inmueble (art. 4.c).',
  'credit.guide.law_change.p3':
    'Si un contrato pasa del tope de la TAE, solo se devuelve el capital en los plazos acordados, con un interés de la mitad del tope, salvo que el prestamista lo corrija antes de una queja (art. 75). Desde el 25-01-2027, y también en los contratos anteriores, el interés de demora no puede pasar del interés del crédito más 3 puntos, y los gastos por un impago tienen que ser los reales y estar en el contrato (art. 58).',
  'credit.guide.channels.title': 'Dónde informarte gratis',
  'credit.guide.channels.p1':
    'Solo canales oficiales y gratuitos: esta página no enlaza a despachos ni a empresas que gestionan casos.',
  'credit.guide.unchecked.title': 'Lo que la revisión no mira',
  'credit.faq.apr': '¿Qué es la TAE?',
  'credit.faq.apr_answer':
    'Es el coste total del crédito expresado en un porcentaje anual: incluye los intereses, las comisiones y gastos que pagas por el crédito y la prima de un seguro cuando es obligatorio para obtenerlo. La ley fija cómo se calcula (art. 32 y anexo I de la Ley 16/2011). Esta página la vuelve a calcular con las cifras de tu contrato y la compara con la que dice, las dos redondeadas a un decimal con la regla del anexo I.',
  'credit.faq.revolving': '¿Qué es una tarjeta revolving?',
  'credit.faq.revolving_answer':
    'Una tarjeta en la que devuelves lo que gastas en cuotas mensuales, fijas o en un porcentaje de la deuda, y lo que devuelves vuelve a estar disponible. Los intereses se cobran sobre lo que debes, así que con una cuota baja la deuda puede tardar años en bajar. La revisión calcula su TAE con los supuestos de la ley y cuántos meses tardarías en pagarla sin nuevas compras.',
  'credit.faq.average_rate': '¿Qué es el tipo medio del Banco de España?',
  'credit.faq.average_rate_answer':
    'Es el tipo de interés medio que el Banco de España publica cada mes para los créditos al consumo, según el periodo en que el tipo está fijado al principio, y para las tarjetas revolving, sin comisiones (cuadro 19.4 de su Boletín Estadístico). Para las tarjetas revolving, el Tribunal Supremo toma como referencia una diferencia de más de 6 puntos porcentuales sobre ese tipo (STS 258/2023); es un criterio del tribunal, no una norma. Para los préstamos, la revisión da solo la diferencia en puntos. En ningún caso calcula un importe: un juez valora además las circunstancias del caso.',
  'credit.faq.early_repayment': '¿Cuánto me pueden cobrar por devolver el préstamo antes?',
  'credit.faq.early_repayment_answer':
    'Como mucho, el 1 % de lo que devuelves si quedaba más de un año hasta el final pactado, y el 0,5 % si quedaba un año o menos (art. 30.2 de la Ley 16/2011), y nunca más que los intereses que quedaban por pagar (art. 30.5). Nada si lo paga un seguro destinado a ello o en un periodo con interés variable (art. 30.3). El prestamista solo puede cobrar más si demuestra que el reembolso le hizo perder más (art. 30.4).',
  'credit.faq.withdrawal': '¿Cuántos días tengo para desistir de un crédito?',
  'credit.faq.withdrawal_answer':
    '14 días naturales desde que lo contrataste o, si recibiste el contrato y su información después, desde ese día, sin contar el primero (art. 28 de la Ley 16/2011). Basta con enviar tu comunicación como tarde el último día, en papel o en otro soporte duradero. Después devuelves el capital y los intereses de los días que lo tuviste en 30 días como mucho.',
  'credit.faq.before_2011': '¿Y si mi contrato es anterior a 2011?',
  'credit.faq.before_2011_answer':
    'La Ley 16/2011 se aplica a los contratos celebrados desde el 25-09-2011; los anteriores los regían otras reglas, que aquí no se calculan. A una tarjeta revolving anterior sí se le compara la TAE con el tipo medio, porque el criterio del Tribunal Supremo no depende de la fecha del contrato; si es anterior a junio de 2010, con el 19,32 % que tomó el tribunal para esos contratos.',
  'credit.faq.new_law': '¿Cuándo cambia la ley de crédito al consumo?',
  'credit.faq.new_law_answer':
    'El 25-01-2027. Ese día entra en vigor el Real Decreto-ley 44/2026 para los contratos celebrados desde entonces, y desde el 25-02-2027 los contratos nuevos tienen un tope general del 22 % TAE. La revisión aplica a cada contrato la ley de su fecha.',
  'credit.faq.data': '¿Qué pasa con los datos que escribo?',
  'credit.faq.data_answer':
    'Todo se calcula en tu dispositivo: lo que escribes no sale de él ni se guarda. La revisión no pide tu nombre, tu DNI ni tu número de cuenta. De tu visita solo se mide, sin cookies, por qué hojas pasas y el resultado en códigos de una lista cerrada, nunca tus cifras, tus fechas ni el nombre del prestamista.',
  'credit.tab.producto': 'Contrato',
  'credit.tab.interes': 'Coste',
  'credit.tab.amortizacion': 'Devolución',
  'credit.tab.desistimiento': 'Desistir',
  'credit.tab.resultado': 'Resultado',
  'credit.answer.yes': 'Sí',
  'credit.answer.no': 'No',
  'credit.answer.unknown': 'No lo sé',

  'credit.product.question': 'Tu crédito',
  'credit.product.help': 'Ten a mano el contrato y, si lo tienes, el cuadro de cuotas.',
  'credit.product.kind': '¿Qué es?',
  'credit.product.kind.personal_loan': 'Préstamo personal',
  'credit.product.kind.car_loan': 'Financiación de coche',
  'credit.product.kind.revolving': 'Tarjeta revolving',
  'credit.product.kind.mortgage': 'Préstamo con hipoteca',
  'credit.product.kind.lease': 'Renting sin opción de compra',

  'credit.purpose.question': 'Para qué es',
  'credit.purpose.purpose': '¿Para qué lo pediste?',
  'credit.purpose.purpose_hint': 'Si lo pediste para las dos cosas, elige el uso principal.',
  'credit.purpose.purpose.personal': 'Para mí o mi casa, fuera de mi trabajo o negocio',
  'credit.purpose.purpose.business': 'Para mi negocio o mi profesión',

  'credit.amount.question': 'El importe',
  'credit.amount.principal': 'Importe del préstamo',
  'credit.amount.principal_hint':
    'El capital prestado, en euros, sin sumarle comisiones ni seguros. Por ejemplo, 10.500,00.',
  'credit.amount.limit': 'Límite de la tarjeta',
  'credit.amount.limit_hint': 'En euros, el que dice el contrato o el último extracto.',

  'credit.dates.question': 'Las fechas',
  'credit.dates.agreed': '¿Cuándo lo contrataste?',
  'credit.dates.agreed_hint': 'El día que pone el contrato.',
  'credit.dates.drawn': '¿Cuándo recibiste el dinero?',
  'credit.dates.drawn_hint': 'El día en que te lo ingresaron o se pagó al vendedor.',

  'credit.rate.question': 'El interés',
  'credit.rate.nominal': 'Tipo de interés nominal (TIN)',
  'credit.rate.nominal_hint': 'En % al año, por ejemplo 7,99.',
  'credit.rate.type': '¿El interés es fijo o variable?',
  'credit.rate.type.fixed': 'Fijo',
  'credit.rate.type.variable': 'Variable',

  'credit.apr.question': 'La TAE del contrato',
  'credit.apr.stated': '¿Tu contrato indica la TAE?',
  'credit.apr.declared': 'TAE que dice tu contrato',
  'credit.apr.declared_hint': 'En %, por ejemplo 8,29. Suele ir junto al TIN.',
  'credit.apr.total': 'Importe total adeudado que dice tu contrato',
  'credit.apr.total_hint': 'Si no lo encuentras, déjalo en blanco.',

  'credit.instalments.question': 'Las cuotas',
  'credit.instalments.count': 'Número de cuotas',
  'credit.instalments.amount': 'Importe de cada cuota',
  'credit.instalments.amount_hint':
    'Cuotas mensuales iguales, en euros; una última cuota más grande va aparte.',
  'credit.instalments.first': 'Día de la primera cuota',
  'credit.instalments.first_hint': 'Las demás se cuentan cada mes desde ese día.',

  'credit.balloon.question': 'La cuota final',
  'credit.balloon.has': '¿Hay una última cuota más grande que las demás?',
  'credit.balloon.has_hint': 'Es habitual al financiar un coche.',
  'credit.balloon.amount': 'Importe de la cuota final',
  'credit.balloon.due': 'Día de la cuota final',
  'credit.balloon.due_hint': 'Si no lo sabes, déjalo en blanco: se calcula de las dos formas.',

  'credit.opening.question': 'La comisión de apertura',
  'credit.opening.fee': 'Comisión de apertura',
  'credit.opening.fee_hint': 'En euros. Si no te la cobraron, déjalo en blanco.',
  'credit.other.question': 'Otros gastos',
  'credit.other.fee': 'Otros gastos al contratarlo',
  'credit.other.fee_hint':
    'Como estudio o gestión, sumados, en euros. Si no hubo, déjalo en blanco.',
  'credit.charges.how': '¿Cómo la pagaste?',
  'credit.charges.how.deducted': 'Me llegó menos dinero',
  'credit.charges.how.financed': 'Se sumó al préstamo',
  'credit.charges.how.paid': 'La pagué aparte',
  'credit.charges.how_other': '¿Cómo los pagaste?',
  'credit.charges.how_other.deducted': 'Me llegó menos dinero',
  'credit.charges.how_other.financed': 'Se sumaron al préstamo',
  'credit.charges.how_other.paid': 'Los pagué aparte',

  'credit.insurance.question': 'El seguro',
  'credit.insurance.has': '¿Contrataste un seguro con el préstamo?',
  'credit.insurance.premium': 'Prima del seguro',
  'credit.insurance.premium_hint': 'En euros. Si se paga con cada cuota, lo de cada vez.',
  'credit.insurance.kind': '¿Cómo se paga?',
  'credit.insurance.kind.single': 'Una sola vez',
  'credit.insurance.kind.periodic': 'Con cada cuota',
  'credit.insurance_terms.question': 'Más sobre el seguro',
  'credit.insurance.financed': '¿La prima se sumó al préstamo?',
  'credit.insurance.required': '¿Te dijeron que era obligatorio para darte el préstamo?',
  'credit.insurance.required_hint':
    'Solo entra en la TAE si lo era. Si no lo sabes, se calcula de las dos formas.',

  'credit.card.question': 'Tu tarjeta',
  'credit.card.fee': 'Cuota anual de la tarjeta',
  'credit.card.fee_hint': 'En euros. Si no tiene, déjalo en blanco.',
  'credit.card.payment': 'Lo que pagas cada mes',
  'credit.card.balance': 'Lo que debes ahora',
  'credit.card.balance_hint':
    'En euros, como dice el último extracto. Si no sabes lo que debes, déjalo en blanco.',

  'credit.compare.question': 'La TAE que se compara',
  'credit.compare.apr': '¿Qué TAE se compara con el tipo medio del Banco de España?',
  'credit.compare.apr_hint':
    'La que sale de las cifras solo es la de tu contrato si has metido todos sus gastos y seguros.',
  'credit.compare.apr.recalculated': 'La que sale de las cifras que has metido',
  'credit.compare.apr.declared': 'La que dice tu contrato',

  'credit.repayment.question': 'Si lo devolviste antes',
  'credit.repayment.repaid': '¿Has devuelto antes de tiempo todo o parte del préstamo?',
  'credit.repayment.on': 'Día en que lo devolviste',
  'credit.repayment.principal': 'Capital que devolviste',
  'credit.repayment.principal_hint': 'En euros, sin la compensación ni los intereses.',
  'credit.compensation.question': 'Lo que te cobraron',
  'credit.compensation.charged': 'Compensación que te cobraron por devolverlo antes',
  'credit.compensation.charged_hint': 'En euros. Si no te cobraron nada, escribe 0.',
  'credit.compensation.interest': 'Intereses que te cobraron ese día',
  'credit.compensation.interest_hint': 'Si la liquidación los separa. Si no, déjalo en blanco.',
  'credit.agreed_end.question': 'El final pactado',
  'credit.agreed_end.end': 'Día en que acababa el préstamo según el contrato',
  'credit.agreed_end.end_hint': 'El de la última cuota.',
  'credit.agreed_end.interest': 'Intereses que quedaban por pagar según el cuadro',
  'credit.agreed_end.interest_hint':
    'Desde el día en que lo devolviste. Si no lo sabes, déjalo en blanco.',
  'credit.repayment_terms.question': 'Quién lo pagó',
  'credit.repayment_terms.insurance': '¿Lo pagó un seguro?',
  'credit.repayment_terms.insurance_hint':
    'Por ejemplo, un seguro que cubre la deuda si falta quien lo pidió.',
  'credit.repayment_terms.discount':
    '¿El concesionario te cobró un descuento que te había hecho por financiar?',

  'credit.withdrawal.question': 'Tu copia del contrato',
  'credit.withdrawal.received': '¿Te dieron una copia del contrato con sus condiciones?',
  'credit.withdrawal.received_hint': 'En papel o en otro soporte duradero, como un PDF.',
  'credit.withdrawal.received_on': 'Día en que la recibiste, si fue después de contratarlo',
  'credit.withdrawal.received_on_hint': 'Si fue el mismo día, déjalo en blanco.',

  'credit.result.title': 'Resultado',
  'credit.result.out_of_scope': 'Fuera de esta revisión',
  'credit.result.information': 'Para que lo sepas',
  'credit.result.unchecked': 'Lo que esta revisión no mira',
  'credit.result.rules': 'Normas y criterios',
  'credit.result.how': 'Cómo se calcula',
  'credit.result.channels': 'Dónde informarte gratis',
  'credit.result.channels_portal':
    'El Portal del Cliente Bancario del Banco de España, que explica tus derechos como cliente.',
  'credit.result.channels_service': 'El Servicio de Reclamaciones del Banco de España.',
  'credit.result.channels_consumer':
    'Las oficinas municipales de información al consumidor (OMIC) y los servicios de consumo de tu comunidad autónoma.',
  'credit.result.restart': 'Empezar de nuevo',
  'credit.pass.title': 'El informe y la carta',
  'credit.pass.text':
    'Por 4,99 € ves qué puntos son, con su cuenta y la norma en que se apoyan, y descargas el informe en PDF, con la tabla de pagos con que se calcula la TAE, lo que añade cada gasto y el tope por devolverlo antes, y, si tu revisión tiene cifras para ella, la carta sobre la compensación por devolverlo antes. Se generan en tu dispositivo.',
  'credit.pass.claim_title': 'Qué puntos son y qué dice la ley de cada uno',
  'credit.pass.price':
    '4,99 € con IVA incluido. Un solo pago, sin cuenta ni suscripción. El pase dura 7 días y solo vale en este navegador, también para las demás revisiones de la web: en ese tiempo puedes rehacer o corregir tu revisión y volver a descargar el informe y la carta sin pagar otra vez. En otro dispositivo, en una ventana privada o si borras los datos de navegación, se pierde.',
  'credit.pass.download_information_letter':
    'Descargar la carta que pide la información de tu crédito (PDF, gratis)',
  'credit.pass.download_repayment_letter':
    'Descargar la carta sobre la compensación por devolverlo antes (PDF)',
  'credit.pass.letter_note':
    'Las cartas son plantillas. Se descargan en tu dispositivo y no se envían desde aquí: usarlas o no, y cómo, es decisión tuya.',
  'credit.letters.title': 'Carta que puedes descargar gratis',
  'credit.letters.text':
    'Esta carta solo pide información a la entidad que te dio el crédito y se descarga gratis. Se genera en tu dispositivo.',
  'credit.letter.legend': 'Tus datos para las cartas (opcional)',
  'credit.letter.id': 'DNI o NIE (opcional)',
  'credit.letter.company': 'Entidad que te dio el crédito',
  'credit.letter.reference': 'Número de contrato',
  'credit.letter.privacy':
    'Estos datos solo se usan para rellenar las cartas en tu dispositivo; no se envían ni se guardan.',

  'client.credit.result.lead':
    'Cada partida, con la cuenta que lleva a ella y la norma o el criterio en que se apoya. Los días que quedan se cuentan desde hoy.',
  'client.credit.result.lead_out_of_scope':
    'Este crédito queda fuera de lo que revisa esta página.',
  'client.credit.result.lead_unnamed':
    'Cuántos puntos podrían no cuadrar y, si hay euros, cuánto suman, redondeado. Cuáles son, con su cuenta y la norma en que se apoyan, va con el pase.',
  'client.credit.about': 'unos {importe}',
  'client.credit.about_under_one': 'menos de 1 €',
  'client.credit.count_one': 'Es un punto.',
  'client.credit.count_many': 'Son {n} puntos.',
  'client.credit.count_amount': 'Lo cobrado por encima de lo que permite la ley suma {importe}.',
  'client.credit.count_amount_up_to':
    'Lo cobrado por encima de lo que permite la ley suma {importe}, y hasta {hasta} según un dato que no sabes.',
  'client.credit.count_amount_only_up_to':
    'Según un dato que no sabes, lo cobrado por encima de lo que permite la ley puede llegar a {hasta}.',
  'client.credit.unit.day_one': '{n} día',
  'client.credit.unit.day_many': '{n} días',
  'client.credit.unit.month_one': '{n} mes',
  'client.credit.unit.month_many': '{n} meses',
  'client.credit.unit.points': '{n} puntos',

  'client.credit.item.apr': 'La TAE de tu contrato',
  'client.credit.item.indicator': 'Tu TAE frente al tipo medio del Banco de España',
  'client.credit.item.early_repayment': 'Compensación por devolverlo antes',
  'client.credit.item.dealer_discount': 'Descuento que pierdes al devolverlo antes',
  'client.credit.item.withdrawal': 'Desistir del crédito',

  'client.credit.status.matches': 'Coincide',
  'client.credit.documents.mark_derived': 'Sale de lo leído en tus documentos · confianza {nivel}',
  'client.credit.documents.quote.compensation':
    'Lo que dice tu contrato sobre devolver el préstamo antes de tiempo',
  'client.credit.documents.quote.infoReceived': 'Lo que dice tu contrato sobre el desistimiento',
  'client.credit.documents.quote_note':
    'Copiado tal cual del documento: compáralo con lo que marcas aquí.',
  'client.credit.documents.schedule':
    'Alguna cifra de las cuotas sale del cuadro de amortización: compárala con tu contrato.',
  'client.credit.documents.schedule_uneven':
    'Las cuotas del cuadro no son todas iguales, así que su importe no se ha pasado: escribe tú el de las cuotas normales y, si la última es más grande, márcala como cuota final.',
  'client.credit.documents.charges_apart':
    'Tus documentos traen varios gastos del mismo tipo que se pagaron de forma distinta, así que no se han sumado: escríbelos tú en su hoja.',
  'client.credit.documents.premium_periodic':
    'La prima leída es la de un seguro que se paga a plazos: comprueba que es lo que pagas con cada cuota.',
  'client.credit.documents.card_statement':
    'Lo que pagas cada mes y lo que debes salen del extracto más reciente que has subido: compruébalos.',
  'client.credit.documents.minimum_payment':
    'Lo que pagas cada mes sale de la cuota mínima que dice el contrato: si pagas otra cantidad, cámbiala.',
  'client.credit.documents.remaining_interest':
    'Los intereses que quedaban por pagar suman los de las filas del cuadro posteriores al día en que lo devolviste: compruébalos.',
  'client.credit.documents.rows_cut':
    'Tus documentos traen más filas de las que se leen de una vez, así que no se ha contado nada con el cuadro: compara las cuotas y los extractos con tus documentos.',
  'client.credit.documents.check.net_above_principal':
    'El importe entregado leído es mayor que el importe del préstamo: revisa los dos.',
  'client.credit.documents.check.declared_total_mismatch':
    'Las cuotas leídas suman más que el importe total adeudado que dice el documento: revisa esas cifras.',
  'client.credit.documents.check.schedule_rows_do_not_sum':
    'En alguna fila del cuadro, los intereses y el capital no suman la cuota: revisa las cifras del cuadro.',
  'client.credit.documents.check.schedule_balance_jump':
    'En el cuadro, el capital pendiente no baja lo que amortiza cada cuota: revisa sus filas.',
  'client.credit.documents.check.repayment_after_end':
    'El día de la amortización leído es posterior al final pactado: revisa las dos fechas.',
  'client.credit.documents.check.statement_total_below_balance':
    'En algún extracto, el total a pagar es menor que lo que debes: revisa sus cifras.',
  'client.credit.status.contract_lower':
    'La TAE de tu contrato es más baja que la que sale de sus cifras ({declarada} frente a {calculada})',
  'client.credit.status.contract_higher':
    'Para revisar: la TAE de tu contrato es más alta que la que sale de sus cifras ({declarada} frente a {calculada})',
  'client.credit.status.contract_missing': 'Tu contrato no indica la TAE',
  'client.credit.status.unsolvable': 'Para revisar: con estas cifras no sale una TAE',
  'client.credit.status.above_general_cap':
    'Por encima del tope general del art. {art_reembolso} ({importe})',
  'client.credit.status.within_cap': 'Dentro del tope',
  'client.credit.status.charged_without_basis': 'Cobro de más ({importe})',
  'client.credit.status.nothing_charged': 'No cabe compensación y no te la cobraron',
  'client.credit.status.open': 'Abierto hasta el {fecha} ({dias} desde hoy)',
  'client.credit.status.open_today': 'Hoy es el último día ({fecha})',
  'client.credit.status.ended': 'El plazo terminó el {fecha}',
  'client.credit.status.not_started': 'El plazo aún no ha empezado',
  'client.credit.status.review_it': 'Para revisar',
  'client.credit.status.not_entered': 'No lo has metido',
  'client.credit.status.depends': 'Depende de un dato que no sabes',
  'client.credit.status.out_of_scope': 'Esta revisión no cubre este crédito',

  'client.credit.indicator.status.above': 'Más de 6 puntos por encima del tipo medio ({puntos})',
  'client.credit.indicator.status.edge':
    'En el borde: depende de cómo se ajuste el tipo medio por comisiones',
  'client.credit.indicator.status.below': 'Por debajo del umbral de 6 puntos ({puntos})',
  'client.credit.indicator.status.distance_only': 'Diferencia con el tipo medio: {puntos}',
  'client.credit.indicator.status.not_published':
    'El Banco de España aún no ha publicado el tipo de ese mes',
  'client.credit.indicator.status.no_data': 'El Banco de España no tiene dato de ese mes',
  'client.credit.indicator.status.not_entered': 'No lo has metido',

  'client.credit.depends.insurance_required':
    'Depende de si el seguro era obligatorio para darte el préstamo, que no sabes.',
  'client.credit.depends.balloon_due': 'Depende del día de la cuota final, que no sabes.',
  'client.credit.depends.insurance_required_and_balloon_due':
    'Depende de si el seguro era obligatorio y del día de la cuota final, que no sabes.',
  'client.credit.depends.repayment_base':
    'Depende de sobre qué importe se calcula el tope: la ley habla del importe reembolsado y no está claro si incluye los intereses de ese día.',
  'client.credit.reading.insurance_counted': 'Si el seguro era obligatorio',
  'client.credit.reading.insurance_left_out': 'Si no lo era',
  'client.credit.reading.balloon_with_last': 'Si la cuota final va con la última cuota',
  'client.credit.reading.balloon_month_after': 'Si va un mes después',
  'client.credit.reading.principal_and_interest': 'Con el capital y los intereses de ese día',
  'client.credit.reading.principal_only': 'Con solo el capital',

  'client.credit.calculation.scope.mortgage':
    'Esta revisión es para créditos al consumo sin hipoteca: un préstamo con garantía hipotecaria tiene otras reglas, que aquí no se calculan.',
  'client.credit.calculation.scope.lease_without_purchase':
    'La ley de crédito al consumo deja fuera el renting sin obligación de comprar el bien al final (Ley 16/2011, art. 3; Real Decreto-ley 44/2026, art. 4.g), así que aquí no se calcula.',
  'client.credit.calculation.scope.business':
    'La ley de crédito al consumo es para quien pide el crédito para fines ajenos a su negocio o su profesión (Ley 16/2011, art. 2; Real Decreto-ley 44/2026, art. 2.c): un crédito para tu negocio queda fuera de esta revisión.',
  'client.credit.calculation.scope.under_200':
    'La ley de crédito al consumo deja fuera los créditos de menos de 200 € (Ley 16/2011, art. 3), así que aquí no se calcula.',
  'client.credit.calculation.scope.over_100k':
    'Desde el 25-01-2027, la ley deja fuera los créditos de más de 100.000 € (Real Decreto-ley 44/2026, art. 4.c), salvo los que son para reformar una vivienda y no tienen garantía sobre un inmueble. Aquí no se distingue ese caso, así que no se calcula.',
  'client.credit.calculation.scope.before_lcc':
    'Lo contrataste antes del 25-09-2011, cuando entró en vigor la Ley 16/2011, de contratos de crédito al consumo: lo regían otras reglas, que aquí no se calculan.',
  'client.credit.calculation.scope.indicator_only':
    'Tu tarjeta es anterior al 25-09-2011, cuando entró en vigor la Ley 16/2011: aquí solo se compara su TAE con el tipo medio, un criterio del Tribunal Supremo que no depende de la fecha del contrato.',
  'client.credit.calculation.item.not_entered': 'No has metido este dato, así que no se calcula.',

  'client.credit.calculation.apr.recomputed': 'Con las cifras que has metido, la TAE sale {apr}.',
  'client.credit.calculation.apr.matches':
    'Tu contrato dice {declared}: coincide a un decimal con la que sale de sus cifras.',
  'client.credit.calculation.apr.contract_lower':
    'Tu contrato dice {declared}, menos que la que sale de sus cifras ({apr}). Si falta algún gasto o seguro en lo que has metido, la cifra cambia. La ley trata este caso en su art. 21.4, que dice que sus consecuencias se modularán; aquí no se calcula ningún importe.',
  'client.credit.calculation.apr.contract_lower_rdl44':
    'Tu contrato dice {declared}, menos que la que sale de sus cifras ({apr}). Si falta algún gasto o seguro en lo que has metido, la cifra cambia. El Real Decreto-ley 44/2026 obliga a que el contrato diga la TAE (art. 31.2.g), pero no dice qué pasa si la que dice es más baja que la real; aquí no se calcula ningún importe.',
  'client.credit.calculation.apr.contract_higher':
    'Tu contrato dice {declared}, más que la que sale de sus cifras ({apr}). Puede deberse a algún gasto o seguro que falta en lo que has metido.',
  'client.credit.calculation.apr.contract_missing':
    'Has indicado que tu contrato no dice la TAE. Para ese caso, la ley dice que tu obligación se reduce a pagar el interés legal en los plazos convenidos (art. {art_sin_tae}); aquí no se calcula ninguna cifra.',
  'client.credit.calculation.apr.unsolvable':
    'Con estas cifras no sale una sola TAE: puede haber algún error en los importes o las fechas que has metido.',
  'client.credit.calculation.apr.one_decimal':
    'Las dos se comparan redondeadas a un decimal con la regla del anexo I; aquí se muestran con dos.',
  'client.credit.calculation.apr.revolving_assumption':
    'Para una tarjeta, la TAE se calcula con los supuestos de la ley (anexo I, parte II): dispones de todo el límite, {limit}, y lo devuelves en un año, en 12 cuotas mensuales con la misma parte de capital más los intereses de lo pendiente; la cuota anual y las comisiones se pagan al principio.',
  'client.credit.calculation.apr.revolving_before_2013':
    'Tu tarjeta es anterior al 09-02-2013, cuando cambiaron los supuestos con que la ley calcula la TAE de una tarjeta. La versión anterior del anexo también supone un año y doce plazos mensuales iguales, pero no dice desde cuándo se cuentan, así que aquí no se calcula.',
  'client.credit.calculation.apr.insurance_counted':
    'Se cuenta la prima del seguro: entra en el coste del crédito cuando el seguro es obligatorio para obtenerlo.',
  'client.credit.calculation.apr.insurance_left_out':
    'No se cuenta la prima del seguro: solo entra en el coste del crédito cuando el seguro es obligatorio para obtenerlo.',
  'client.credit.calculation.apr.balloon_with_last':
    'La cuota final se cuenta el mismo día que la última cuota.',
  'client.credit.calculation.apr.balloon_month_after':
    'La cuota final se cuenta un mes después de la última cuota.',
  'client.credit.calculation.apr.total_payable':
    'Importe total que pagas, según estas cifras: {euros}.',
  'client.credit.calculation.apr.total_cost':
    'Coste total del crédito: {euros}, lo que pagas menos lo que recibiste.',
  'client.credit.calculation.apr.declared_total':
    'Tu contrato dice que el importe total adeudado es {euros}.',
  'client.credit.calculation.apr.contribution.opening':
    'La comisión de apertura añade {points} puntos a la TAE.',
  'client.credit.calculation.apr.contribution.study':
    'La comisión de estudio añade {points} puntos a la TAE.',
  'client.credit.calculation.apr.contribution.management':
    'Los gastos de gestión añaden {points} puntos a la TAE.',
  'client.credit.calculation.apr.contribution.other':
    'Los otros gastos añaden {points} puntos a la TAE.',
  'client.credit.calculation.apr.contribution.insurance':
    'El seguro añade {points} puntos a la TAE.',

  'client.credit.calculation.indicator.not_entered':
    'Falta la TAE con la que comparar, así que no se compara.',
  'client.credit.calculation.indicator.term_unknown':
    'No se puede saber en qué plazo del Banco de España cae tu préstamo: depende del día de la cuota final, que no sabes.',
  'client.credit.calculation.indicator.not_published':
    'El Banco de España aún no ha publicado el tipo medio de {month}.',
  'client.credit.calculation.indicator.no_data':
    'El Banco de España no da un tipo medio de {month} en esta serie.',
  'client.credit.calculation.indicator.apr_recalculated':
    'Se compara la TAE que sale de las cifras de tu contrato: {apr}.',
  'client.credit.calculation.indicator.apr_declared':
    'Se compara la TAE que dice tu contrato: {apr}.',
  'client.credit.calculation.indicator.reference_revolving':
    'El tipo medio de las tarjetas revolving en {month}, según el Banco de España, fue del {rate}.',
  'client.credit.calculation.indicator.reference_loan':
    'El tipo medio de los créditos al consumo con un plazo como el tuyo, {term}, en {month}, según el Banco de España, fue del {rate}.',
  'client.credit.calculation.indicator.reference_loan_fixation':
    'El tipo medio de los créditos al consumo con el tipo fijado hasta un año, en {month}, según el Banco de España, fue del {rate}.',
  'client.credit.calculation.indicator.reference_2010':
    'Tu tarjeta es anterior a junio de 2010, cuando empieza la serie del Banco de España: se toma el {rate} que tomó el Tribunal Supremo para esos contratos (STS 258/2023).',
  'client.credit.calculation.indicator.variable_rate_series':
    'Con interés variable, el Banco de España clasifica el crédito por el periodo en que el tipo está fijado al principio; se toma el de hasta un año, porque no consta cuándo se revisa.',
  'client.credit.calculation.indicator.above':
    'Tu TAE está {points} puntos por encima del tipo medio: más de 6 puntos.',
  'client.credit.calculation.indicator.edge':
    'Tu TAE está {points} puntos por encima del tipo medio.',
  'client.credit.calculation.indicator.below':
    'La diferencia con el tipo medio es de {points} puntos: no pasa de 6 puntos.',
  'client.credit.calculation.indicator.distance':
    'La diferencia con el tipo medio es de {points} puntos.',
  'client.credit.calculation.indicator.loan_criterion':
    'En un préstamo, el Tribunal Supremo no aplica directamente el umbral de 6 puntos de las tarjetas revolving, pero dice que puede tenerse en cuenta. En el caso que juzgó, con 8,51 puntos de diferencia, lo consideró notablemente superior al normal del dinero (STS 366/2026). Aquí solo se da la diferencia.',
  'client.credit.calculation.indicator.loan_criterion_unread':
    'Para los préstamos, el criterio del Tribunal Supremo sobre esa diferencia aún no se ha comprobado en el texto de la sentencia, así que solo se da la diferencia, sin compararla con ningún umbral.',
  'client.credit.calculation.indicator.revolving_criterion':
    'Para las tarjetas revolving, el Tribunal Supremo toma como referencia una diferencia de más de 6 puntos porcentuales sobre el tipo medio (STS 258/2023). Es un criterio del tribunal, no una norma.',
  'client.credit.calculation.indicator.edge_reason':
    'El tipo de 2010 no incluye comisiones; la STS 258/2023 estima que la TAE sería de 20 a 30 centésimas más: entre 6 y 6,30 puntos, el resultado depende de cómo se ajuste.',
  'client.credit.calculation.indicator.judge':
    'Es una referencia, no una conclusión: un juez valora además las circunstancias del caso.',
  'client.credit.calculation.indicator.channels':
    'Puedes informarte gratis en el Banco de España y en los servicios de consumo de tu comunidad o tu ayuntamiento.',

  'client.credit.calculation.early_repayment.paid_by_insurance':
    'Lo pagó un seguro: en ese caso la ley no permite cobrar compensación (art. {art_seguro}).',
  'client.credit.calculation.early_repayment.variable_rate':
    'Tu préstamo tiene interés variable: en un periodo sin tipo fijo la ley no permite cobrar compensación (art. {art_variable}). Si empezaba con un tramo a tipo fijo y lo devolviste dentro de ese tramo, no es así: entonces cuentan los topes del art. {art_tope}, y esta revisión no sabe en qué tramo estabas.',
  'client.credit.calculation.early_repayment.nothing_charged': 'No te cobraron nada por ello.',
  'client.credit.calculation.early_repayment.charged_without_basis':
    'Te cobraron {charged} de compensación, que en este caso la ley no permite.',
  'client.credit.calculation.early_repayment.over_a_year':
    'Entre el día en que lo devolviste ({on}) y el final pactado ({end}) quedaba más de un año, contado de fecha a fecha: el tope es el 1 % de lo reembolsado (art. {art_tope}).',
  'client.credit.calculation.early_repayment.up_to_a_year':
    'Entre el día en que lo devolviste ({on}) y el final pactado ({end}) quedaba un año o menos, contado de fecha a fecha: el tope es el 0,5 % de lo reembolsado (art. {art_tope}).',
  'client.credit.calculation.early_repayment.base_with_interest':
    'Sobre {base}, el capital más los intereses de ese día, el {rate} da {cap}.',
  'client.credit.calculation.early_repayment.base_principal':
    'Sobre {base}, el capital devuelto, el {rate} da {cap}.',
  'client.credit.calculation.early_repayment.interest_cap':
    'Además, nunca puede pasar de los intereses que quedaban por pagar (art. {art_intereses}): el tope queda en {cap}.',
  'client.credit.calculation.early_repayment.above_general_cap':
    'Te cobraron {charged}: {over} por encima de ese tope.',
  'client.credit.calculation.early_repayment.losses':
    'El prestamista solo puede cobrar más si demuestra que el reembolso le hizo perder más que ese tope (art. {art_perdidas}).',
  'client.credit.calculation.early_repayment.within_cap':
    'Te cobraron {charged}: no pasa de ese tope.',
  'client.credit.calculation.early_repayment.under_500':
    'Si con ese pago lo devolviste entero, la ley no permite cobrar ninguna compensación, porque es menos de 500 € (art. 46.4.c).',
  'client.credit.calculation.dealer_discount.review_it':
    'Lo que cobra el concesionario por perder un descuento por financiar no es la compensación del prestamista, así que no se compara con el tope del art. {art_reembolso}. El contrato tiene que decir el precio al contado (art. {art_menciones}), y puedes no financiar la compra y pagarla como acordaste con el vendedor (art. {art_opcion}). Lo que pase con ese descuento depende de lo que diga tu contrato.',
  'client.credit.calculation.dealer_discount.shared_cap':
    'Lo que te cobra el concesionario por perder un descuento por financiar cuenta junto con la compensación del prestamista: entre los dos no pueden pasar del tope por devolver el crédito antes (art. 46.7). Suma lo que te cobró cada uno y compáralo con ese tope. Solo puede ser más si el prestamista demuestra pérdidas mayores (art. 46.3).',

  'client.credit.calculation.withdrawal.start':
    'Son 14 días naturales desde el día en que lo contrataste, el {day}, sin contar ese día.',
  'client.credit.calculation.withdrawal.start_on_terms':
    'Son 14 días naturales desde que recibes el contrato y su información: como llegaron después, se cuentan desde el {day}, sin contar ese día.',
  'client.credit.calculation.withdrawal.days_left': 'El último día es el {day}, dentro de {days}.',
  'client.credit.calculation.withdrawal.days_left_today': 'Hoy, {day}, es el último día.',
  'client.credit.calculation.withdrawal.ended': 'El plazo terminó el {day}.',
  'client.credit.calculation.withdrawal.not_started':
    'Son 14 días naturales desde que recibes el contrato y su información. Como aún no los has recibido, el plazo aún no ha empezado.',
  'client.credit.calculation.withdrawal.outer_limit':
    'En cualquier caso, el plazo acaba el {day}, 12 meses y 14 días después de contratarlo (art. 44.2), salvo que no te informaran de que podías desistir.',
  'client.credit.calculation.withdrawal.outer_limit_passed':
    'El límite de 12 meses y 14 días desde que lo contrataste pasó el {day} (art. 44.2). Solo podrías desistir aún si no te informaron de que tenías ese derecho, y eso no se pregunta aquí.',
  'client.credit.calculation.withdrawal.linked_purchase':
    'Si el préstamo paga la compra de un bien, tienes que devolver el bien y comunicarlo al prestamista, con el justificante, en 5 días hábiles como mucho desde la devolución; y si la tienda garantiza el reembolso durante más de 14 días, ese plazo vale también para desistir del crédito (art. 44.3).',
  'client.credit.calculation.withdrawal.receipt_unknown':
    'No sabes si recibiste el contrato y su información después, así que se cuenta desde el día en que lo contrataste; si llegaron después, el plazo acaba más tarde.',
  'client.credit.calculation.withdrawal.send_by':
    'Basta con enviar tu comunicación como tarde ese último día, en papel o en otro soporte duradero (art. {art_desistir_plazo}).',
  'client.credit.calculation.withdrawal.effects':
    'Si desistes, devuelves el capital y los intereses de los días que lo tuviste en 30 días como mucho, y los servicios accesorios ligados al crédito, como un seguro, quedan sin efecto (art. {art_desistir}).',

  'client.credit.calculation.information.contract_mentions':
    'La ley lista lo que tiene que decir el contrato, como el tipo de interés, la TAE, el importe total o el derecho a desistir (art. {art_menciones}).',
  'client.credit.calculation.information.contract_mentions.missing':
    'Has indicado que a tu contrato le falta alguna.',
  'client.credit.calculation.information.contract_mentions.revolving':
    'El de una tarjeta revolving tiene que avisar además de que en cada liquidación devuelves una parte del capital, de que la cuota puede variar y de que con cuotas más bajas tardas más en pagar y pagas más intereses (art. 31.3).',
  'client.credit.calculation.information.contract_mentions.consequences':
    'Lo que pasa si falta alguna lo dice el art. {art_faltas}.',
  'client.credit.calculation.information.contract_mentions.consequences_rdl44':
    'Si falta la TAE, los intereses se quedan en el interés legal (art. 74.2). Si falta otro dato, pueden bajar según el perjuicio que te cause, como mucho a la mitad o al interés legal si es mayor (art. 74.3).',
  'client.credit.calculation.information.linked_insurance.apr':
    'La prima de un seguro entra en la TAE cuando el seguro es obligatorio para obtener el crédito.',
  'client.credit.calculation.information.linked_insurance.withdrawal':
    'Si desistes del crédito, el seguro accesorio queda sin efecto (art. {art_desistir_seguro}).',
  'client.credit.calculation.information.linked_insurance.unused_premium':
    'Si lo devuelves antes, el art. {art_prima} se ocupa de la parte de la prima que no se ha consumido.',
  'client.credit.calculation.information.unused_premium.guide':
    'Como orientación, repartiendo la prima a partes iguales por los días del préstamo, la parte sin consumir sería de unos {euros}. Es orientativa: tu póliza fija el método.',
  'client.credit.calculation.information.opening_fee.guide':
    'Al devolver el crédito antes, la parte de la comisión de apertura que pasa de 150 €, que aquí son {over}, se reduce en proporción al plazo (disposición adicional sexta). Como orientación, si lo devolviste entero serían unos {euros}.',
  'client.credit.calculation.information.cost_cap.limit':
    'Un crédito contratado desde el {since} no puede tener una TAE de más del {cap}, contando los servicios accesorios como un seguro, mientras un reglamento no fije otro tope (art. 70.1 y disposición transitoria tercera).',
  'client.credit.calculation.information.cost_cap.within':
    'La que sale de tu contrato es {apr}: no pasa del tope.',
  'client.credit.calculation.information.cost_cap.above':
    'La que sale de tu contrato es {apr}: pasa del tope.',
  'client.credit.calculation.information.cost_cap.depends':
    'Según el día en que se pague la cuota final, la que sale de tu contrato es {lowest}, que no pasa del tope, o {highest}, que sí pasa.',
  'client.credit.calculation.information.cost_cap.small_purchase':
    'Si el crédito pagó una compra en cuotas mensuales, puede costar más: el coste total puede llegar al mayor de dos importes, el que sale con la TAE máxima o el 7 % del crédito, que aquí son {allowance}. El tuyo cuesta {cost}.',
  'client.credit.calculation.information.cost_cap.breach':
    'Si un crédito pasa del tope, solo tienes que devolver el capital en los plazos acordados con un interés del {rate}, la mitad del tope, salvo que el prestamista lo corrija y te devuelva lo cobrado de más antes de que presentes una queja (art. 75).',
  'client.credit.calculation.information.cost_cap.high_cost':
    'Los créditos de alto coste de prestamistas autorizados para darlos tienen sus propios topes (art. 72), y esta revisión no los mira.',
  'client.credit.calculation.information.cost_cap.card':
    'Si tu tarjeta no tiene fecha de fin o se renueva sola, el interés nominal (TIN) por lo que debes no puede pasar del {cap} desde el primer periodo de liquidación posterior al {since} (Real Decreto-ley 44/2026, disposición transitoria segunda). El que has puesto es {rate}.',
  'client.credit.calculation.information.cost_cap.card_above':
    'Pasa del tope. El prestamista podía cancelar la tarjeta al empezar ese periodo y mantener el interés de antes para lo que ya debías; si no comunicó la cancelación, el tope vale para tu tarjeta.',
  'client.credit.calculation.information.cash_price':
    'En una compra financiada, el contrato tiene que decir el bien y su precio al contado (art. {art_menciones}).',
  'client.credit.calculation.information.linked_credit':
    'Si el préstamo sirve solo para pagar la compra de un bien o un servicio concretos y forma una unidad con esa compra, es un crédito vinculado (art. {art_vinculado}). Entonces el contrato tiene que decir el bien y su precio al contado (art. {art_precio}); si desistes de la compra, el préstamo deja de obligarte sin penalización (art. {art_vinculado_desistir}); y si el bien no llega o no es conforme, en algunos casos esos derechos valen también frente al prestamista (art. {art_vinculado_prestamista}).',
  'client.credit.calculation.information.cash_option':
    'Y puedes no financiar la compra y pagarla como acordaste con el vendedor (art. {art_opcion}).',
  'client.credit.calculation.information.revolving_info':
    'La orden de transparencia bancaria prevé que una tarjeta revolving informe al menos cada trimestre de lo que se debe, el tipo, la cuota y cuándo y por cuánto acabarías de pagarla (art. 33 quinquies), y que, si lo pides, te den en 5 días hábiles lo pagado y lo que se debe, con su desglose, y un cuadro de amortización (art. 33 sexies). No se ha comprobado a qué entidades y contratos anteriores llega, así que no se afirma que la tuya lo deba.',
  'client.credit.calculation.information.card_payoff.months':
    'Con una deuda de {balance} y pagando {payment} al mes sin nuevas compras, tardarías {months} en pagarla y pagarías {interest} de intereses.',
  'client.credit.calculation.information.card_payoff.never':
    'Con una deuda de {balance}, los intereses del mes son unos {interest}: con una cuota de {payment} la deuda no baja.',
  'client.credit.calculation.information.card_adaptation':
    'Si tu tarjeta no tiene fecha de fin o se renueva sola, su contrato tiene que adaptarse a la nueva ley en tres meses desde el 25-01-2027. El prestamista te manda los cambios: si pasan tres meses sin que te opongas y sigues usando la tarjeta, cuentan como aceptados. Si no los aceptas, la tarjeta se cancela y devuelves lo que debes con las condiciones de antes, sin coste añadido (Real Decreto-ley 44/2026, disposición transitoria segunda).',
  'client.credit.calculation.information.late_interest.rate':
    'Si te retrasas en un pago, el interés de demora no puede pasar del interés de tu crédito más 3 puntos: con tu {rate}, el {max}. Solo se cobra sobre lo vencido y sin pagar, y no se suma al capital (Real Decreto-ley 44/2026, art. 58.5).',
  'client.credit.calculation.information.late_interest.charges':
    'Los gastos por gestionar ese impago tienen que estar en el contrato, corresponder a lo que de verdad cuesta, cobrarse una sola vez por cada impago y anunciarse antes, con el plazo para ponerte al día (art. 58.1).',
  'client.credit.calculation.information.law_change':
    'A los contratos celebrados desde el 25-01-2027 se les aplica el Real Decreto-ley 44/2026. El tuyo es anterior: sigue con la Ley 16/2011, salvo en lo que la nueva ley aplica también a los contratos de antes.',

  'client.credit.info.contract_mentions': 'Lo que tiene que decir tu contrato',
  'client.credit.info.cost_cap': 'El tope a lo que cuesta un crédito',
  'client.credit.info.linked_insurance': 'El seguro ligado al crédito',
  'client.credit.info.unused_premium': 'La prima sin consumir',
  'client.credit.info.opening_fee': 'La comisión de apertura',
  'client.credit.info.cash_price': 'Si financias una compra',
  'client.credit.info.linked_credit': 'Si financia una compra concreta',
  'client.credit.info.revolving_info': 'La información de tu tarjeta',
  'client.credit.info.card_payoff': 'Cuánto tardarías en pagar la tarjeta',
  'client.credit.info.card_adaptation': 'Tu tarjeta y la nueva ley',
  'client.credit.info.late_interest': 'Si te retrasas en un pago',
  'client.credit.info.law_change': 'La ley cambia el 25-01-2027',

  'client.credit.unchecked.clause_transparency':
    'Si las cláusulas de tu contrato son claras y válidas',
  'client.credit.unchecked.insurance_required': 'Si un seguro era de verdad obligatorio',
  'client.credit.unchecked.default_charges': 'Las comisiones por impago',
  'client.credit.unchecked.limit_changes': 'Los cambios de límite de una tarjeta',
  'client.credit.unchecked.novation':
    'Lo que cambia si amplías el plazo o el importe de un contrato anterior al 25-01-2027',

  'client.credit.norm.in_force': 'en vigor',
  'client.credit.norm.pending_validation': 'pendiente de convalidación',
  'client.credit.norm.repealed': 'derogada el {fecha}',
  'client.credit.norm.draft': 'en tramitación: no se aplica',
  'client.credit.norm.conditional': 'pendiente de una condición',
  'client.credit.source.since': 'con efectos desde el {desde}',
  'client.credit.source.between': 'con efectos del {desde} al {hasta}',
  'client.credit.source.case_law': 'criterio del Tribunal Supremo',
  'client.credit.source.checked': 'estado a {fecha}',
  'client.credit.source.case_law_unverified': 'sin comprobar en el texto de la sentencia',
  'client.credit.source.official_data': 'dato oficial',
  'client.credit.source.statute': 'norma',

  'client.credit.error.missing_value': 'Falta este dato',
  'client.credit.error.missing_choice': 'Elige una respuesta',
  'client.credit.error.invalid_date': 'La fecha no es válida',
  'client.credit.error.invalid_amount': 'No se entiende la cifra: escríbela como 1.234,56',
  'client.credit.error.invalid_rate': 'No se entiende el porcentaje: escríbelo como 7,99',
  'client.credit.error.invalid_count': 'Escribe un número entero, como 48',
  'client.credit.error.in_future': 'Esa fecha aún no ha llegado',
  'client.credit.error.before_agreed': 'Esa fecha es anterior al día en que lo contrataste',
  'client.credit.error.outside_term': 'Esa fecha queda fuera del plazo del préstamo',
  'client.credit.error.amount_range': 'Escribe una cifra mayor que 0 y de hasta 1.000.000',
  'client.credit.error.rate_range': 'Escribe un porcentaje entre 0 y 100',
  'client.credit.error.count_range': 'Escribe entre 1 y 600 cuotas',
  'client.credit.error.above_principal': 'Es más que el importe del préstamo',
  'client.credit.error.in_schedule': 'Esa cuota ya está en el cuadro',

  'client.credit.answer.yes': 'Sí',
  'client.credit.answer.no': 'No',
  'client.credit.answer.unknown': 'No lo sé',

  'client.credit.letter.lender': 'Entidad',
  'client.credit.letter.reference': 'Número de contrato',
  'client.credit.letter.regards': 'Un saludo.',
  'client.credit.letter.about.personal_loan':
    'Te escribo por mi préstamo personal, que contraté el {fecha}.',
  'client.credit.letter.about.car_loan':
    'Te escribo por el préstamo con el que financié la compra de un coche, que contraté el {fecha}.',
  'client.credit.letter.about.revolving':
    'Te escribo por mi tarjeta de pago aplazado (revolving), que contraté el {fecha}.',
  'client.credit.letter.information.title': 'Petición de información de mi crédito',
  'client.credit.letter.information.schedule':
    'El art. {art_cuadro} ({ley}) recoge el derecho a recibir, si se pide, de forma gratuita y en cualquier momento del contrato, un extracto en forma de cuadro de amortización. Te pido el cuadro de amortización de mi crédito.',
  'client.credit.letter.information.breakdown':
    'Te pido el desglose de lo que he pagado hasta hoy, con la parte que ha ido a intereses, a comisiones y a capital, y de lo que queda por pagar. La orden de transparencia bancaria prevé este desglose para las tarjetas de pago aplazado.',
  'client.credit.letter.information.reply':
    'Puedes enviármelo por escrito, por el medio que uses para comunicarte conmigo.',
  'client.credit.letter.information.filename': 'eslojusto-carta-informacion-credito.pdf',
  'client.credit.letter.repayment.title':
    'Revisión de la compensación por devolver antes el crédito',
  'client.credit.letter.repayment.body':
    'El {fecha} devolví antes de tiempo {capital} de capital y me cobraste {cobrado} como compensación por ese reembolso anticipado. El final pactado del crédito era el {fin}.',
  'client.credit.letter.repayment.over_a_year':
    'Entre ese día y el final pactado quedaba más de un año, contado de fecha a fecha, así que la ley fija como tope el 1 % del importe reembolsado (art. {art_tope}, {ley}).',
  'client.credit.letter.repayment.up_to_a_year':
    'Entre ese día y el final pactado quedaba un año o menos, contado de fecha a fecha, así que la ley fija como tope el 0,5 % del importe reembolsado (art. {art_tope}, {ley}).',
  'client.credit.letter.repayment.base_with_interest':
    'Sobre {base}, el capital más los intereses liquidados ese día, el tope es de {tope}.',
  'client.credit.letter.repayment.base_principal':
    'Sobre {base}, el capital devuelto, el tope es de {tope}.',
  'client.credit.letter.repayment.interest_cap':
    'Además, la compensación no puede pasar de los intereses que quedaban por pagar (art. {art_intereses}): el tope queda en {tope}.',
  'client.credit.letter.repayment.over':
    'La compensación cobrada pasa de ese tope en {diferencia}.',
  'client.credit.letter.repayment.ask':
    'Te pido que revises esta compensación o, si se basa en una pérdida mayor por el reembolso, que me la justifiques, como prevé el art. {art_perdidas}.',
  'client.credit.letter.repayment.paid_by_insurance':
    'El reembolso lo pagó un seguro, y para ese caso la ley no permite cobrar compensación (art. {art_seguro}, {ley}).',
  'client.credit.letter.repayment.variable_rate':
    'En ese periodo el tipo de interés no era fijo, y para ese caso la ley no permite cobrar compensación (art. {art_variable}, {ley}).',
  'client.credit.letter.repayment.ask_no_basis': 'Te pido que revises este cobro.',
  'client.credit.letter.repayment.lowest':
    'Sobre qué importe se calcula el tope admite dos lecturas: estas cifras son las de la que da menos diferencia.',
  'client.credit.letter.repayment.filename': 'eslojusto-carta-compensacion-credito.pdf',

  'client.credit.report.title': 'Revisión de tu préstamo o tu tarjeta',
  'client.credit.report.intro':
    'Este informe compara las cifras de tu crédito con lo que dice la ley, partida por partida, con los datos que confirmaste en la revisión: la TAE que sale de ellas, cómo queda frente al tipo medio del Banco de España, el tope por devolverlo antes y el plazo para desistir. Donde el resultado depende de un dato que no sabes, da cada lectura. Informa sobre la ley y no es asesoramiento jurídico.',
  'client.credit.report.footer':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Normas, criterios y tipos medios según su estado el {fecha}.',
  'client.credit.report.filename': 'eslojusto-informe-credito.pdf',
  'client.credit.report.your_data': 'Tus datos',
  'client.credit.report.no_figure': 'Sin dato',
  'client.credit.report.product': 'Tu crédito',
  'client.credit.report.product.personal_loan': 'Préstamo personal',
  'client.credit.report.product.car_loan': 'Financiación de coche',
  'client.credit.report.product.revolving': 'Tarjeta revolving',
  'client.credit.report.agreed': 'Cuando lo contrataste',
  'client.credit.report.drawn': 'Cuando recibiste el dinero',
  'client.credit.report.principal': 'Importe del préstamo',
  'client.credit.report.limit': 'Límite de la tarjeta',
  'client.credit.report.net': 'Lo que recibiste',
  'client.credit.report.nominal_rate': 'Tipo de interés nominal (TIN)',
  'client.credit.report.rate_type': 'Tipo de interés',
  'client.credit.report.rate.fixed': 'Fijo',
  'client.credit.report.rate.variable': 'Variable',
  'client.credit.report.declared_apr': 'TAE que dice tu contrato',
  'client.credit.report.declared_total': 'Importe total adeudado que dice tu contrato',
  'client.credit.report.instalments': 'Cuotas',
  'client.credit.report.instalments_regular': '{n} cuotas de {importe}, la primera el {fecha}',
  'client.credit.report.instalments_schedule': 'Cuadro de {n} cuotas',
  'client.credit.report.balloon': 'Cuota final',
  'client.credit.report.balloon_on': '{importe}, el {fecha}',
  'client.credit.report.charge.opening': 'Comisión de apertura',
  'client.credit.report.charge.study': 'Comisión de estudio',
  'client.credit.report.charge.management': 'Gastos de gestión',
  'client.credit.report.charge.other': 'Otros gastos',
  'client.credit.report.charge_how.deducted': '{importe}, descontados de lo que recibiste',
  'client.credit.report.charge_how.financed': '{importe}, sumados al préstamo',
  'client.credit.report.charge_how.paid': '{importe}, pagados aparte',
  'client.credit.report.insurance': 'Seguro ligado al crédito',
  'client.credit.report.insurance_single': 'Prima única de {importe}',
  'client.credit.report.insurance_periodic': 'Prima de {importe} con cada cuota',
  'client.credit.report.insurance_required': 'Obligatorio para darte el crédito',
  'client.credit.report.balance': 'Deuda de la tarjeta',
  'client.credit.report.payment': 'Cuota mensual',
  'client.credit.report.annual_fee': 'Cuota anual',
  'client.credit.report.repaid_on': 'Devolución anticipada',
  'client.credit.report.repaid': 'Capital devuelto',
  'client.credit.report.compensation': 'Compensación cobrada',
  'client.credit.report.agreed_end': 'Final pactado',
  'client.credit.report.summary_title': 'Resumen',
  'client.credit.report.summary_none':
    'Esta revisión no cuenta ningún importe cobrado por encima de un tope legal.',
  'client.credit.report.summary':
    'Por devolverlo antes, te cobraron {importe} por encima de los topes del art. {art_reembolso}.',
  'client.credit.report.summary_up_to':
    'Por devolverlo antes, te cobraron {importe} por encima de los topes del art. {art_reembolso}, y hasta {maximo} según cómo se lea un dato.',
  'client.credit.report.summary_doubtful':
    'Por devolverlo antes, según cómo se lea un dato, la compensación pasaría de los topes del art. {art_reembolso} hasta en {maximo}; no se cuenta porque no pasa en todas las lecturas.',
  'client.credit.report.items': 'Partida por partida',
  'client.credit.report.how': 'Cómo se calcula',
  'client.credit.report.flows.normalised_months':
    'Pagos con que se calcula la TAE, con su momento en años desde que recibiste el dinero: lo que recibes en positivo y lo que pagas en negativo. Como las cuotas son mensuales, cada mes cuenta como un doceavo de año (anexo I de la ley).',
  'client.credit.report.flows.days':
    'Pagos con que se calcula la TAE, con su momento en años desde que recibiste el dinero: lo que recibes en positivo y lo que pagas en negativo. Como las fechas no son regulares, el tiempo se cuenta en días, sobre 365 o 366 en un año bisiesto (anexo I de la ley).',
  'client.credit.report.flow': '{fecha} (t = {t})',
  'client.credit.report.flows_solved':
    'La TAE es el tipo anual que hace que todos estos pagos, descontados a su momento, sumen cero: {tae}.',
  'client.credit.report.norms': 'Las normas y criterios, y su estado',
  'client.credit.report.information': 'Para que lo tengas en cuenta',
  'client.credit.report.unchecked': 'Lo que esta revisión no comprueba',
  'client.credit.report.channels': 'Dónde informarte gratis',
  'client.credit.report.channels_text':
    'En el Portal del Cliente Bancario del Banco de España, en el Servicio de Reclamaciones del Banco de España, y en las oficinas municipales de información al consumidor (OMIC) y los servicios de consumo de tu comunidad autónoma.',
  'mortgage.title': 'Gastos y comisiones de tu hipoteca: qué dice la ley',
  'mortgage.description':
    'Qué gastos de tu hipoteca pone la ley a cargo del banco, qué reparto aplica el Tribunal Supremo a los anteriores a 2019 y los topes de sus comisiones.',
  'mortgage.h1': 'Los gastos, las comisiones y las cláusulas de tu hipoteca',
  'mortgage.lead':
    'Con los datos de tu escritura y de tus facturas: qué gastos de la constitución pone la ley a cargo del banco, qué reparto aplica el Tribunal Supremo a las escrituras anteriores a 2019, si una comisión por amortizar o por pasar a tipo fijo pasó del tope legal y qué dicen la ley y los tribunales de las cláusulas de tu escritura. Para la hipoteca de una persona sobre su vivienda.',
  'mortgage.beta': 'Beta',
  'mortgage.beta_note':
    'Sección en pruebas. Las cifras salen de lo que escribes y de la ley; lo que depende de un juez va siempre aparte.',
  'mortgage.no_js':
    'La revisión necesita JavaScript. Se hace entera en tu dispositivo y lo que escribes no sale de él.',
  'mortgage.reviewed': 'Revisado el {fecha}',
  'mortgage.app_name': 'Revisión de los gastos y las comisiones de tu hipoteca',
  'mortgage.guide.title': 'Qué dicen la ley y los tribunales de tu hipoteca',
  'mortgage.guide.lead':
    'Qué gastos de la constitución pone la ley a cargo del banco desde 2019, qué depende de un juez, qué topes tienen las comisiones por amortizar o pasar a tipo fijo y qué te tienen que dar antes de la escritura, con la norma o la sentencia de la que sale cada cosa.',
  'mortgage.guide.sources': 'Fuentes',
  'mortgage.guide.source_lcci': 'Ley 5/2019',
  'mortgage.guide.who': 'Quién está detrás',
  'mortgage.guide.rules': 'Normas y criterios',
  'mortgage.guide.faq': 'Preguntas frecuentes',
  'mortgage.guide.case_law': 'criterio del {tribunal}',
  'mortgage.guide.case_law_unverified':
    'criterio del {tribunal}, sin comprobar en el texto de la sentencia',
  'mortgage.guide.as_of': 'Lo que han dicho los tribunales, estado a {fecha}.',
  'mortgage.guide.table.caption': 'Quién paga cada gasto de una escritura desde el 16-06-2019',
  'mortgage.guide.table.cost': 'Gasto',
  'mortgage.guide.table.who': 'A cargo de',
  'mortgage.guide.table.notary': 'Notaría de la escritura del préstamo',
  'mortgage.guide.table.copies': 'Copias de la escritura',
  'mortgage.guide.table.registry': 'Registro de la hipoteca',
  'mortgage.guide.table.agency': 'Gestoría',
  'mortgage.guide.table.valuation': 'Tasación',
  'mortgage.guide.table.tax': 'Impuesto del préstamo (AJD)',
  'mortgage.guide.table.act': 'Acta notarial previa',
  'mortgage.guide.table.lender': 'El banco',
  'mortgage.guide.table.requester': 'Quien las pide',
  'mortgage.guide.table.borrower': 'Quien pide el préstamo',
  'mortgage.guide.table.lender_since': 'El banco, desde el 10-11-2018',
  'mortgage.guide.table.nobody': 'Nadie: no se cobra',
  'mortgage.guide.law.title': 'Desde el 16-06-2019, lo dice la ley',
  'mortgage.guide.law.p1':
    'Para las escrituras desde el 16-06-2019, la Ley 5/2019 reparte los gastos de constituir la hipoteca: el banco paga la notaría de la escritura del préstamo, el registro y la gestoría; la tasación la paga quien pide el préstamo, y cada copia, quien la pide (art. 14.1.e). Sus reglas son imperativas: un acuerdo con el banco no las cambia (art. 3).',
  'mortgage.guide.law.p2':
    'Es una regla de la ley y no depende de un juez: si la factura de un gasto del préstamo muestra que lo pagaste tú, la revisión da la cifra en el total «Por ley». El acta notarial previa no se cobra (art. 15.8): si la pagaste, la revisión lo cuenta aparte, como algo que no debía cobrarse.',
  'mortgage.guide.tax.title': 'El impuesto del préstamo (AJD)',
  'mortgage.guide.tax.p1':
    'Desde el 10-11-2018, el impuesto de actos jurídicos documentados de la escritura del préstamo lo paga el banco: el Real Decreto-ley 17/2018 cambió el art. 29 de la ley del impuesto para las escrituras desde ese día. En las anteriores, esta revisión no lo cuenta. El impuesto de la compraventa de la vivienda es otro y no entra aquí.',
  'mortgage.guide.before_2019.title': 'Antes del 16-06-2019, lo que han dicho los tribunales',
  'mortgage.guide.before_2019.p1':
    'Para las escrituras anteriores no hay una ley que reparta estos gastos. Cuando la escritura de un consumidor tenía una cláusula que ponía los gastos a su cargo, el Tribunal Supremo aplica un reparto: al banco le correspondían la mitad de la notaría de la escritura del préstamo y todo el registro de la hipoteca, la gestoría y la tasación (STS 35/2021 y STS 816/2023). Antes, en 2020, el Tribunal de Justicia de la Unión Europea dijo que, si un juez anula esa cláusula, lo pagado por ella se devuelve salvo lo que el Derecho nacional, sin la cláusula, ponga a cargo del consumidor (C-224/19). Las copias de la escritura no dependen de ese reparto: el arancel de los notarios pone el pago a cargo de quien pide el servicio, así que cada copia la paga quien la pide y la del banco es suya (Real Decreto 1426/1989, anexo II, norma general 6.ª).',
  'mortgage.guide.before_2019.p2':
    'Es lo que han dicho los tribunales, no la ley: para que se devuelva hace falta que el banco lo acepte o que un juez anule la cláusula de gastos. Y es solo para quien pidió la hipoteca como particular, para su casa.',
  'mortgage.guide.before_2019.p3':
    'La revisión aplica ese reparto factura a factura y da la cifra en un total aparte del de la ley. Según el Tribunal Supremo, a lo que se devuelve se suma el interés legal desde el día de cada pago, por analogía con el art. 1896 del Código Civil (STS 725/2018); la revisión también lo calcula, solo sobre ese reparto: el total «Por ley» se da sin interés.',
  'mortgage.guide.floor.title': 'La cláusula suelo',
  'mortgage.guide.floor.p1':
    'Una cláusula suelo fija un tipo mínimo: aunque el índice baje, el interés no baja de ahí. Desde el 16-06-2019, la ley prohíbe ese límite en las hipotecas de tipo variable (art. 21.3) y exige que el interés no sea negativo (art. 21.4).',
  'mortgage.guide.floor.p2':
    'Para las escrituras anteriores, lo que hay es criterio de los tribunales. El Tribunal de Justicia de la Unión Europea dijo en 2016 que, cuando un juez anula una cláusula suelo, lo que se devuelve no puede limitarse a lo pagado después de su sentencia (C-154/15), y en 2020, que una cláusula suelo puede cambiarse por un acuerdo posterior si se acepta de forma libre e informada, lo que comprueba el juez (C-452/18).',
  'mortgage.guide.floor.p3':
    'Si tu cláusula se explicó con claridad lo examina un juez en cada caso: esta revisión te dice si aparece en tu escritura, pero no la valora ni calcula lo que supuso en tus cuotas.',
  'mortgage.guide.irph.title': 'El IRPH',
  'mortgage.guide.irph.p1':
    'El IRPH, el índice de referencia de préstamos hipotecarios, es un índice oficial con el que algunas hipotecas calculan su tipo variable en lugar del Euríbor.',
  'mortgage.guide.irph.p2':
    'Según el Tribunal de Justicia de la Unión Europea, el juez examina caso por caso si se explicó con claridad cómo se calculaba el interés y qué suponía, y cuenta, por ejemplo, si se dio información sobre cómo había evolucionado el índice (C-125/18 y C-265/22). Hay más preguntas pendientes ante ese tribunal. Depende de cada caso y de un juez: esta revisión no lo valora ni calcula ningún importe.',
  'mortgage.guide.fees.title': 'Comisiones por amortizar o pasar a tipo fijo',
  'mortgage.guide.fees.p1':
    'Desde el 16-06-2019, con tipo variable la escritura puede fijar una compensación por amortizar antes de tiempo con un tope del 0,15 % de lo amortizado en los 5 primeros años o del 0,25 % en los 3 primeros, y después ninguna (art. 23.5). Con tipo fijo, el tope es del 2 % en los 10 primeros años y del 1,5 % después (art. 23.7). En todos los casos, nunca más que la pérdida que sufre el banco (art. 23.8), que aquí no se puede calcular.',
  'mortgage.guide.fees.p2':
    'Por pasar de variable a fijo, el tope es hoy del 0,05 % de lo amortizado en los 3 primeros años del préstamo; sin amortizar capital no se puede cobrar nada, y pasados esos 3 años, tampoco (art. 23.6). Entre el 24-11-2022 y el 31-12-2024 no se podía cobrar compensación por amortizar una hipoteca de tipo variable ni por pasarla a fijo (Real Decreto-ley 19/2022, disposición adicional primera).',
  'mortgage.guide.fees.p3':
    'Para escrituras entre el 09-12-2007 y el 15-06-2019, la Ley 41/2007 fija como tope el 0,5 % de lo amortizado en los 5 primeros años y el 0,25 % después (art. 8); con tipo fijo, o si el tipo se revisa con menos frecuencia que cada 12 meses, permite además la compensación por riesgo de tipo de interés que fije la escritura (art. 9). El derecho a pasar a tipo fijo del art. 23.6 alcanza a las escrituras de cualquier fecha (disposición transitoria primera, 3, de la Ley 5/2019); si su tope y la ventana de 2022 a 2024 alcanzan a estas escrituras no está claro: la revisión da las dos cuentas y el total cuenta la más baja. Las anteriores al 09-12-2007 las regía otra norma, que aquí no se comprueba.',
  'mortgage.guide.fein.title': 'Lo que te tienen que dar antes de la escritura',
  'mortgage.guide.fein.p1':
    'Desde el 16-06-2019, el banco te entrega, al menos 10 días naturales antes de la escritura, la ficha europea de información normalizada (FEIN), que es una oferta vinculante; la ficha de advertencias estandarizadas (FiAE); si el tipo es variable, un documento con las cuotas en distintos escenarios; el proyecto de contrato, con todos los gastos desglosados, y el reparto de los gastos (art. 14.1).',
  'mortgage.guide.fein.p2':
    'Como tarde el día anterior a la escritura, vas al notario que elijas, que te asesora sobre cada cláusula de esas fichas y lo deja en un acta. Sin esa acta no se puede hacer la escritura, que la menciona, y el acta no se cobra (art. 15).',
  'mortgage.guide.limits.title': 'Desde cuándo cuentan los plazos',
  'mortgage.guide.limits.p1':
    'Según el Tribunal de Justicia de la Unión Europea, el plazo para pedir lo pagado por una cláusula de gastos puede empezar a contar cuando es firme la sentencia que la anula, salvo que el banco pruebe que ya se podía conocer antes que la cláusula no era válida (C-561/21). El Tribunal Supremo lo aplica a los gastos de la hipoteca (STS 857/2024).',
  'mortgage.guide.limits.p2':
    'Es el criterio, no un cálculo de tu caso: esta revisión no dice si en tu caso ha pasado algún plazo.',
  'mortgage.guide.prior_step.title': 'El paso previo del art. 439 bis',
  'mortgage.guide.prior_step.p1':
    'Desde el 03-04-2025, antes de acudir a un juzgado por cláusulas de una hipoteca, la ley regula un paso previo del consumidor ante el banco (art. 439 bis de la Ley de Enjuiciamiento Civil): el banco hace un cálculo desglosado, con los intereses, el plazo para llegar a un acuerdo es de un mes como máximo y no se cobra.',
  'mortgage.guide.prior_step.p2':
    'Las cartas de esta web no están pensadas para ese paso. En el enlace tienes el texto de la ley.',
  'mortgage.guide.channels.title': 'Dónde informarte gratis',
  'mortgage.guide.channels.p1':
    'Solo canales oficiales y gratuitos: esta página no enlaza a despachos ni a empresas que gestionan casos.',
  'mortgage.guide.unchecked.title': 'Lo que la revisión no mira',
  'mortgage.faq.expenses': '¿Quién paga la notaría, el registro, la gestoría y la tasación?',
  'mortgage.faq.expenses_answer':
    'Si tu escritura es del 16-06-2019 o posterior, lo dice la ley: el banco paga la notaría de la escritura del préstamo, el registro y la gestoría; la tasación la paga quien pide el préstamo, y cada copia, quien la pide (art. 14.1.e de la Ley 5/2019). Si es anterior, no hay una ley que los reparta: lo que hay es el reparto que aplica el Tribunal Supremo cuando la escritura de un consumidor ponía los gastos a su cargo, y para que se devuelva hace falta que el banco lo acepte o que un juez anule la cláusula.',
  'mortgage.faq.before_2019': '¿Qué cambia si mi hipoteca es anterior a 2019?',
  'mortgage.faq.before_2019_answer':
    'La Ley 5/2019 se aplica a las escrituras desde el 16-06-2019. En las anteriores, el reparto de los gastos sale de lo que han dicho los tribunales: según el Tribunal Supremo, si eras consumidor y tu escritura ponía los gastos a tu cargo, al banco le correspondían la mitad de la notaría y todo el registro, la gestoría y la tasación. Hace falta que el banco lo acepte o que un juez anule la cláusula. La revisión da la cifra de ese reparto y, según el Supremo, el interés legal desde el día de cada pago. Las comisiones por amortizar de las escrituras desde el 09-12-2007 tienen los topes de la Ley 41/2007.',
  'mortgage.faq.tax': '¿Quién paga el impuesto (AJD)?',
  'mortgage.faq.tax_answer':
    'El impuesto de actos jurídicos documentados de la escritura del préstamo lo paga el banco en las escrituras desde el 10-11-2018 (art. 29 de la ley del impuesto, en la redacción del Real Decreto-ley 17/2018). En las anteriores, esta revisión no lo cuenta. El impuesto de la compraventa de la vivienda es otro y no entra aquí.',
  'mortgage.faq.prepayment': '¿Cuánto me pueden cobrar por amortizar?',
  'mortgage.faq.prepayment_answer':
    'Depende de la fecha de la escritura y del tipo. Desde el 16-06-2019: con tipo variable, como mucho el 0,15 % de lo amortizado en los 5 primeros años o el 0,25 % en los 3 primeros, según diga la escritura, y después nada; con tipo fijo, el 2 % en los 10 primeros años y el 1,5 % después (art. 23 de la Ley 5/2019), y nunca más que la pérdida que sufre el banco. Entre el 09-12-2007 y el 15-06-2019, la Ley 41/2007 fija el 0,5 % en los 5 primeros años y el 0,25 % después (art. 8); con tipo fijo, o si el tipo se revisa con menos frecuencia que cada 12 meses, permite además la compensación por riesgo de tipo de interés que fije la escritura (art. 9). Entre el 24-11-2022 y el 31-12-2024 no se podía cobrar nada por amortizar una hipoteca de tipo variable; si eso alcanza a las escrituras anteriores a 2019 no está claro.',
  'mortgage.faq.floor': '¿Qué es una cláusula suelo?',
  'mortgage.faq.floor_answer':
    'Una cláusula que fija un tipo mínimo: aunque el índice baje, el interés de tu hipoteca no baja de ahí. Desde el 16-06-2019, la ley la prohíbe en las hipotecas de tipo variable (art. 21.3 de la Ley 5/2019). En las anteriores, si se explicó con claridad lo examina un juez en cada caso, según lo que han dicho los tribunales. Esta revisión te dice si aparece en tu escritura, pero no la valora ni calcula lo que supuso en tus cuotas.',
  'mortgage.faq.irph': '¿Qué es el IRPH?',
  'mortgage.faq.irph_answer':
    'El índice de referencia de préstamos hipotecarios: un índice oficial con el que algunas hipotecas calculan su tipo variable en lugar del Euríbor. Según el Tribunal de Justicia de la Unión Europea, el juez examina caso por caso si se explicó con claridad, y hay más preguntas pendientes ante ese tribunal. Esta revisión te dice si tu hipoteca lo usa, con la fecha de lo que se sabe, pero no lo valora ni calcula ningún importe.',
  'mortgage.faq.documents': '¿Qué pasa con mis documentos?',
  'mortgage.faq.documents_answer':
    'Si subes páginas de tu escritura y tus facturas, se envían cifradas a un servidor de Amazon Web Services en España, que se las pasa a un modelo de IA (Claude, de Anthropic, a través de Amazon Bedrock) dentro de la Unión Europea. El modelo indica qué es cada página y copia solo los datos que necesita el formulario y el texto de cada cláusula, para que lo confirmes. Una escritura lleva DNI, domicilios, datos de avalistas y, si hay un seguro de vida vinculado, a veces datos de salud: el modelo tiene orden de no copiar nombres de personas, DNI, NIE, domicilios, teléfonos, correos, cuentas ni firmas, ni nada sobre salud, y el servidor descarta cualquier texto copiado que aún lleve un DNI, una cuenta, un correo o un teléfono. No se guarda nada. Si prefieres no subir nada, puedes escribir los datos y nada sale de tu dispositivo.',
  'mortgage.faq.pass': '¿Qué incluye el pase de 4,99 €?',
  'mortgage.faq.pass_answer':
    'El pase vale para cualquier revisión de la web durante 7 días, solo en el navegador con el que pagas. Aquí se ofrece solo si algún gasto o comisión de tu revisión tiene cifra: las cláusulas solas no lo abren. Te deja descargar el informe en PDF, con cada gasto y comisión, su cuenta y cada norma y sentencia con su estado, y, si tu revisión tiene importes que fija la ley, la carta que pide al banco que los revise. La carta que pide la documentación de tu hipoteca es gratis. En otro dispositivo, en una ventana privada o si borras los datos de navegación, el pase se pierde.',
  'mortgage.documents.start_help':
    'Puedes subir tu escritura y tus facturas para rellenar los datos con lo que se lea en ellas, o escribirlos tú. Antes de revisar nada, confirmas cada dato y lees cada cláusula tal como está escrita.',
  'mortgage.documents.upload': 'Sube tu escritura y, si las tienes, tus facturas',
  'mortgage.documents.files_hint':
    'Tu escritura en PDF, entera, o fotos de las páginas que dice la guía y, si los tienes, las facturas de notaría, registro, gestoría y tasación, el modelo 600, la FEIN o la liquidación de una amortización, en el orden que sea. Se leen hasta 25 fotos o páginas en total: de una escritura en PDF más larga, de hasta 80 páginas, se buscan primero las útiles. Las fotos y las páginas de los PDF se convierten en imágenes en tu dispositivo antes de enviarse.',
  'mortgage.documents.consent':
    'Doy mi consentimiento explícito para que una IA lea estos documentos y rellene el formulario. Sé que pueden incluir datos personales, como nombres, DNI o domicilios, también de avalistas, y, si hay un seguro de vida vinculado, datos de salud. Se leen en la Unión Europea y no se guardan.',
  'mortgage.documents.guide.lead':
    'Tu escritura puede tener 25-60 páginas. Si la tienes en PDF, súbela entera: se buscan sus páginas útiles. Si le haces fotos, haz la primera, las de cláusulas financieras (intereses, comisiones, gastos, demora, vencimiento) y tus facturas.',
  'mortgage.documents.guide.first': 'La primera página',
  'mortgage.documents.guide.first_signs':
    'Empieza con el número de la escritura, el lugar, la fecha y el nombre del notario.',
  'mortgage.documents.guide.clauses': 'Las cláusulas financieras',
  'mortgage.documents.guide.clauses_signs':
    'Suelen ir seguidas, cada una con su título: «Intereses», «Comisiones», «Gastos», «Intereses de demora», «Vencimiento anticipado».',
  'mortgage.documents.guide.invoices': 'Tus facturas',
  'mortgage.documents.guide.invoices_signs':
    'Las de notaría, registro, gestoría y tasación, y el modelo 600 del impuesto, si los tienes.',
  'mortgage.documents.guide.caption':
    'El resto de la escritura, como la descripción de la vivienda o los anexos, no hace falta.',
  'mortgage.form_aria': 'Revisión de tu hipoteca',
  'mortgage.tab.hipoteca': 'Hipoteca',
  'mortgage.tab.clausula-gastos': 'Cláusulas',
  'mortgage.tab.facturas': 'Gastos',
  'mortgage.tab.amortizacion': 'Comisiones',
  'mortgage.tab.resultado': 'Resultado',
  'mortgage.answer.yes': 'Sí',
  'mortgage.answer.no': 'No',
  'mortgage.answer.unknown': 'No lo sé',

  'mortgage.loan.question': 'Tu hipoteca',
  'mortgage.loan.help': 'Ten a mano la escritura y, si las tienes, sus facturas.',
  'mortgage.loan.kind': '¿Qué es?',
  'mortgage.loan.kind.standard': 'Hipoteca sobre una vivienda',
  'mortgage.loan.kind.developer_subrogation': 'La del promotor, subrogada al comprar',
  'mortgage.loan.kind.multicurrency': 'Hipoteca multidivisa',
  'mortgage.loan.kind.reverse': 'Hipoteca inversa',
  'mortgage.loan.kind.not_mortgage': 'Préstamo sin hipoteca',

  'mortgage.holder.question': 'Quién y sobre qué',
  'mortgage.holder.borrower': '¿Quién la pidió?',
  'mortgage.holder.borrower.individual': 'Yo, como persona',
  'mortgage.holder.borrower.company': 'Una empresa o sociedad',
  'mortgage.holder.purpose': '¿Sobre qué es la hipoteca?',
  'mortgage.holder.purpose.housing': 'Una vivienda, con su garaje o trastero',
  'mortgage.holder.purpose.business': 'Un local, una nave u otro inmueble de un negocio',

  'mortgage.deed.question': 'La escritura',
  'mortgage.deed.on': 'Fecha de la escritura',
  'mortgage.deed.on_hint': 'La de la escritura del préstamo ante el notario.',
  'mortgage.deed.amount': 'Capital del préstamo',
  'mortgage.deed.amount_hint': 'En euros. Si no lo sabes, déjalo en blanco.',
  'mortgage.deed.consumer': '¿Pediste la hipoteca como particular, para tu casa?',
  'mortgage.deed.consumer_hint':
    'Tu escritura suele decir para qué es el préstamo. El reparto del Tribunal Supremo es solo para quien la pidió como particular.',

  'mortgage.rate.question': 'El tipo de interés',
  'mortgage.rate.type': '¿Qué tipo tiene?',
  'mortgage.rate.type.fixed': 'Fijo',
  'mortgage.rate.type.variable': 'Variable',
  'mortgage.rate.type.mixed': 'Mixto',
  'mortgage.rate.revision': 'Cada cuántos meses se revisa el tipo',
  'mortgage.rate.revision_hint': 'Suele ser 6 o 12. Si no lo sabes, en blanco.',
  'mortgage.rate.deed_percent_question': 'La comisión por amortizar',
  'mortgage.rate.deed_percent_fixed': 'Con tipo fijo (%)',
  'mortgage.rate.deed_percent_variable': 'Con tipo variable (%)',
  'mortgage.rate.deed_percent_hint':
    'Opcional. En la escritura suele llamarse «compensación por desistimiento». Si no la sabes, en blanco: se usa el tope de la ley.',

  'mortgage.expenses_clause.question': 'La cláusula de gastos',
  'mortgage.expenses_clause.present':
    '¿Tu escritura tiene una cláusula que pone los gastos a cargo de quien pide el préstamo?',
  'mortgage.expenses_clause.present_hint':
    'Suele estar entre las cláusulas financieras, con un título como «Gastos a cargo de la parte prestataria».',
  'mortgage.expenses_clause.present.present': 'Sí, la tiene',
  'mortgage.expenses_clause.present.absent': 'No la tiene',
  'mortgage.expenses_clause.present.unknown': 'No lo sé',

  'mortgage.floor.question': 'La cláusula suelo',
  'mortgage.floor.present':
    '¿Tu escritura fija un tipo mínimo, por debajo del cual el interés no baja?',
  'mortgage.floor.percent': 'Tipo mínimo que fija',
  'mortgage.floor.percent_hint':
    'En %, por ejemplo 3. Si solo dice que el interés nunca será negativo, escribe 0.',

  'mortgage.index.question': 'El índice',
  'mortgage.index.irph': '¿El tipo variable se calcula con el IRPH?',
  'mortgage.index.irph_hint':
    'El índice de referencia de préstamos hipotecarios. Lo más habitual es el Euríbor.',

  'mortgage.default.question': 'La demora',
  'mortgage.default.present': '¿Tu escritura fija un interés de demora?',
  'mortgage.default.present_hint': 'El de las cuotas que se pagan tarde.',
  'mortgage.default.rate': 'Interés de demora',
  'mortgage.default.ordinary': 'Interés ordinario',
  'mortgage.default.rates_hint': 'En % al año, como dice la escritura. Si no lo sabes, en blanco.',

  'mortgage.termination.question': 'El vencimiento anticipado',
  'mortgage.termination.present':
    '¿Tu escritura permite al banco pedir todo el préstamo si dejas de pagar?',
  'mortgage.termination.instalments': 'Cuotas impagadas que pide la escritura',
  'mortgage.termination.instalments_hint': 'Si no lo dice o no lo sabes, déjalo en blanco.',

  'mortgage.opening.question': 'La comisión de apertura',
  'mortgage.opening.present': '¿Te cobraron comisión de apertura?',
  'mortgage.opening.amount': 'Comisión de apertura',
  'mortgage.opening.amount_hint': 'Si no lo sabes, en blanco.',
  'mortgage.opening.duplicate': '¿Y por estudio o tramitación?',

  'mortgage.other.question': 'Otras cláusulas',
  'mortgage.other.rounding': '¿El tipo se redondea al alza, por ejemplo al cuarto de punto?',
  'mortgage.other.insurance':
    '¿La escritura te pide contratar un seguro u otro producto con el banco?',

  'mortgage.invoices.question': 'Tus facturas',
  'mortgage.invoices.has': '¿Tienes las facturas o los importes de los gastos de la hipoteca?',
  'mortgage.invoices.has_hint':
    'Notaría, registro, gestoría, tasación e impuesto del préstamo. Sin factura ni importe no se estima nada.',
  'mortgage.invoices.paid_hint': 'Lo que pagaste tú, en euros. Si no la tienes, déjalo en blanco.',
  'mortgage.invoices.mixed': '¿Esa factura incluye también la compraventa, sin separarla?',
  'mortgage.notary.question': 'La notaría',
  'mortgage.notary.loan': 'Notaría del préstamo',
  'mortgage.registry.question': 'El registro',
  'mortgage.registry.mortgage': 'Registro de la hipoteca',
  'mortgage.agency.question': 'La gestoría',
  'mortgage.agency.total': 'Gestoría',
  'mortgage.agency.total_hint': 'El total de su factura, en euros.',
  'mortgage.agency.tax': 'Impuesto pagado por la gestoría',
  'mortgage.agency.registry': 'Registro pagado por la gestoría',
  'mortgage.agency.supplied_hint':
    'Si su factura incluye esos pagos hechos en tu nombre, sus importes. Si no, en blanco.',
  'mortgage.valuation.question': 'La tasación y el acta',
  'mortgage.valuation.total': 'Tasación',
  'mortgage.valuation.act': 'Acta notarial previa',
  'mortgage.valuation.act_hint':
    'Solo existe en escrituras desde el 16-06-2019. Si no te la cobraron, déjalo en blanco.',
  'mortgage.tax.question': 'El impuesto',
  'mortgage.tax.loan': 'Impuesto del préstamo (actos jurídicos documentados)',
  'mortgage.tax.loan_hint':
    'El de la hipoteca (modelo 600), no el de la compraventa. Si lo pagó el banco, déjalo en blanco.',
  'mortgage.paid.question': 'Cuándo pagaste',
  'mortgage.paid.on': 'Día en que pagaste esas facturas',
  'mortgage.paid.on_hint':
    'Si fueron días distintos, el último. Si no lo sabes, déjalo en blanco: se toma el de la escritura.',
  'mortgage.agreement.question': 'Lo que ya hubo',
  'mortgage.agreement.agreement': '¿Llegaste a un acuerdo con el banco sobre estos gastos?',
  'mortgage.agreement.returned': 'Lo que el banco ya te dio de estos gastos',
  'mortgage.agreement.returned_hint': 'En euros. Si no te dio nada, déjalo en blanco.',

  'mortgage.operation.question': 'Amortizaciones y cambios',
  'mortgage.operation.kind': '¿Has amortizado antes de tiempo o cambiado tu hipoteca?',
  'mortgage.operation.kind_hint': 'Si fueron varias, una de ellas.',
  'mortgage.operation.kind.none': 'No',
  'mortgage.operation.kind.partial_prepayment': 'Amorticé una parte',
  'mortgage.operation.kind.full_prepayment': 'La cancelé entera',
  'mortgage.operation.kind.fixed_rate_novation': 'La pasé a tipo fijo',
  'mortgage.operation.kind.creditor_subrogation': 'Me la llevé a otro banco',
  'mortgage.operation.details': 'La operación',
  'mortgage.operation.on': 'Día de la operación',
  'mortgage.operation.principal': 'Capital amortizado',
  'mortgage.operation.principal_hint': 'En euros. Si no amortizaste nada, escribe 0.',
  'mortgage.operation.fee': 'Comisión que te cobraron',
  'mortgage.operation.fee_hint': 'En euros. Si no te cobraron nada, escribe 0.',
  'mortgage.operation.terms': 'Más sobre la operación',
  'mortgage.operation.option': '¿Qué comisión por amortizar fija tu escritura?',
  'mortgage.operation.option_hint': 'Para el tipo variable, en escrituras desde el 16-06-2019.',
  'mortgage.operation.option.a_015_5y': '0,15 % en 5 años',
  'mortgage.operation.option.b_025_3y': '0,25 % en 3 años',
  'mortgage.operation.option.unknown': 'No lo sé',
  'mortgage.operation.insurance_question': 'El seguro',
  'mortgage.operation.insurance': '¿Tenías un seguro ligado a la hipoteca?',

  'mortgage.result.title': 'Resultado',
  'mortgage.result.out_of_scope': 'Fuera de esta revisión',
  'mortgage.result.totals': 'Lo que sale de tus gastos y comisiones',
  'mortgage.result.total_statute': 'Por ley',
  'mortgage.result.total_statute_note':
    'Lo que la ley pone a cargo del banco y pagaste tú: los gastos de escrituras desde el 16-06-2019 y el impuesto desde el 10-11-2018.',
  'mortgage.result.total_case_law': 'Según el reparto del Tribunal Supremo',
  'mortgage.result.total_case_law_note':
    'Para escrituras anteriores al 16-06-2019 de un consumidor. Para que se devuelva hace falta que el banco lo acepte o que un juez anule la cláusula de gastos.',
  'mortgage.result.total_fees': 'Comisiones por encima del tope legal',
  'mortgage.result.total_fees_note': 'Lo que te cobraron por encima del tope que fija la ley.',
  'mortgage.result.totals_apart':
    'Estas cifras no se suman: lo que dice la ley no depende de un juez, y el reparto del Tribunal Supremo sí.',
  'mortgage.result.expenses': 'Gastos de la constitución',
  'mortgage.result.fees': 'Comisiones',
  'mortgage.result.flags': 'Cláusulas de tu escritura',
  'mortgage.result.flags_note':
    'Qué dicen la ley o los tribunales de cada cláusula, con su fuente. Aquí no se valora tu cláusula.',
  'mortgage.result.information': 'Para que lo sepas',
  'mortgage.result.unchecked': 'Lo que esta revisión no mira',
  'mortgage.result.rules': 'Normas y criterios',
  'mortgage.result.how': 'Cómo se calcula',
  'mortgage.result.channels': 'Dónde informarte gratis',
  'mortgage.result.channels_portal':
    'El Portal del Cliente Bancario del Banco de España, que explica tus derechos como cliente.',
  'mortgage.result.channels_service': 'El Servicio de Reclamaciones del Banco de España.',
  'mortgage.result.channels_consumer':
    'Las oficinas municipales de información al consumidor (OMIC) y los servicios de consumo de tu comunidad autónoma.',
  'mortgage.result.restart': 'Empezar de nuevo',
  'mortgage.pass.title': 'El informe y la carta',
  'mortgage.pass.text':
    'Por 4,99 € ves qué gastos y comisiones son y cuánto sale en cada uno, y descargas el informe en PDF, con cada gasto y comisión, su cuenta y cada norma y sentencia con su estado, y, si tu revisión tiene importes que fija la ley, la carta que pide al banco que los revise. Se generan en tu dispositivo.',
  'mortgage.pass.claim_title': 'Qué gastos y comisiones son y cuánto sale en cada uno',
  'mortgage.pass.price':
    '4,99 € con IVA incluido. Un solo pago, sin cuenta ni suscripción. El pase dura 7 días y solo vale en este navegador, también para las demás revisiones de la web: en ese tiempo puedes rehacer o corregir tu revisión y volver a descargar el informe y la carta sin pagar otra vez. En otro dispositivo, en una ventana privada o si borras los datos de navegación, se pierde.',
  'mortgage.pass.download_documents_letter':
    'Descargar la carta que pide la documentación de tu hipoteca (PDF, gratis)',
  'mortgage.pass.download_amounts_letter':
    'Descargar la carta que pide revisar los importes que fija la ley (PDF)',
  'mortgage.pass.prior_step':
    'La ley regula un paso previo concreto antes de acudir a un juzgado por cláusulas de una hipoteca (art. 439 bis LEC). Esta carta no está pensada para eso; aquí tienes el texto.',
  'mortgage.pass.letter_note':
    'Las cartas son plantillas. Se descargan en tu dispositivo y no se envían desde aquí: usarlas o no, y cómo, es decisión tuya.',
  'mortgage.letters.title': 'Carta que puedes descargar gratis',
  'mortgage.letters.text':
    'Esta carta solo pide al banco la documentación de tu hipoteca y se descarga gratis. Se genera en tu dispositivo.',
  'mortgage.letter.legend': 'Tus datos para las cartas (opcional)',
  'mortgage.letter.id': 'DNI o NIE (opcional)',
  'mortgage.letter.company': 'Banco',
  'mortgage.letter.reference': 'Número de préstamo',
  'mortgage.letter.privacy':
    'Estos datos solo se usan para rellenar las cartas en tu dispositivo; no se envían ni se guardan.',

  'client.mortgage.result.lead':
    'Cada gasto, comisión y cláusula, con la cuenta que lleva a ella y la norma o el criterio en que se apoya. Lo que dice la ley y lo que depende de un juez van siempre por separado.',
  'client.mortgage.result.lead_unnamed':
    'Lo que sale en total, redondeado. Qué gastos y comisiones son, con su cuenta y la norma o el criterio en que se apoyan, va con el pase.',
  'client.mortgage.result.lead_out_of_scope':
    'Esta hipoteca queda fuera de lo que revisa esta página.',
  'client.mortgage.about': 'unos {importe}',
  'client.mortgage.about_under_one': 'menos de 1 €',
  'client.mortgage.total.nothing': 'Nada con lo que has metido',
  'client.mortgage.total.nothing_lowest': 'Nada en la lectura más baja',
  'client.mortgage.total.no_figure_yet': 'Sin cifra por ahora',
  'client.mortgage.total.review_it': 'Sin cifra: hay gastos en «Para revisar»',
  'client.mortgage.total.review_it_unnamed':
    'Hay gastos sin cifra cerrada; cuáles son va con el pase',
  'client.mortgage.total.case_law_explained':
    'Las sentencias en que se apoya este reparto aún no se han comprobado en su texto: cada factura explica qué parte le correspondía al banco, sin cifra.',
  'client.mortgage.total.case_law_explained_unnamed':
    'Las sentencias en que se apoya este reparto aún no se han comprobado en su texto, así que aquí no hay cifra. Qué parte de cada gasto le correspondía al banco va con el pase.',
  'client.mortgage.total.fees_more':
    'Si una comisión depende de un dato que no sabes, aquí cuenta la lectura más baja; las demás las ves en esa comisión.',
  'client.mortgage.total.fees_more_unnamed':
    'Si una comisión depende de un dato que no sabes, aquí cuenta la lectura más baja.',
  'client.mortgage.total.no_invoice': 'Sin cifra: no tienes las facturas',
  'client.mortgage.total.transparency_free':
    'Aparte, el acta notarial previa, que no debía cobrarse: unos {importe}.',
  'client.mortgage.total.not_chargeable_free': 'Aparte, lo que no debía cobrarse: unos {importe}.',
  'client.mortgage.total.interest':
    'Interés legal hasta el {fecha}: unos {importe}. El total «Por ley» se da sin interés.',
  'client.mortgage.total.interest_estimated':
    'Interés legal hasta el {fecha}, contado en parte desde la escritura como estimación: unos {importe}. El total «Por ley» se da sin interés.',

  'client.mortgage.invoice.notary_loan': 'Notaría del préstamo',
  'client.mortgage.invoice.notary_purchase': 'Notaría de la compraventa',
  'client.mortgage.invoice.notary_copy_bank': 'Copia de la escritura para el banco',
  'client.mortgage.invoice.notary_copy_borrower': 'Copia de la escritura para ti',
  'client.mortgage.invoice.notary_cancellation': 'Notaría de la cancelación',
  'client.mortgage.invoice.registry_mortgage': 'Registro de la hipoteca',
  'client.mortgage.invoice.registry_purchase': 'Registro de la compraventa',
  'client.mortgage.invoice.registry_cancellation': 'Registro de la cancelación',
  'client.mortgage.invoice.agency': 'Gestoría',
  'client.mortgage.invoice.valuation': 'Tasación',
  'client.mortgage.invoice.ajd_loan': 'Impuesto del préstamo (AJD)',
  'client.mortgage.invoice.ajd_purchase': 'Impuesto de la compraventa',
  'client.mortgage.invoice.transparency_deed': 'Acta notarial previa',

  'client.mortgage.operation.partial_prepayment': 'Amortización parcial',
  'client.mortgage.operation.full_prepayment': 'Cancelación antes de tiempo',
  'client.mortgage.operation.fixed_rate_novation': 'Paso a tipo fijo',
  'client.mortgage.operation.creditor_subrogation': 'Cambio de banco',

  'client.mortgage.clause.floor_clause': 'Cláusula suelo',
  'client.mortgage.clause.irph': 'IRPH',
  'client.mortgage.clause.default_interest': 'Intereses de demora',
  'client.mortgage.clause.early_termination': 'Vencimiento anticipado',
  'client.mortgage.clause.rounding_up': 'Redondeo al alza',
  'client.mortgage.clause.opening_fee': 'Comisión de apertura',
  'client.mortgage.clause.insurance_required': 'Seguros y otros productos vinculados',

  'client.mortgage.status.lender_bears.statute': 'La ley lo pone a cargo del banco: {importe}',
  'client.mortgage.status.lender_bears.case_law':
    'Según el reparto del Tribunal Supremo, le correspondía al banco: {importe}',
  'client.mortgage.status.not_chargeable': 'No debía cobrarse: {importe}',
  'client.mortgage.status.split_explained':
    'Según el reparto del Tribunal Supremo, el {parte} le correspondía al banco (sin cifra por ahora)',
  'client.mortgage.status.borrower_bears': 'A tu cargo',
  'client.mortgage.status.not_applicable': 'No aplica',
  'client.mortgage.status.not_applicable_to_date': 'No aplica a tu fecha',
  'client.mortgage.status.paid_by_bank': 'Lo pagó el banco',
  'client.mortgage.status.not_entered': 'No lo has metido',
  'client.mortgage.status.no_invoice': 'Sin factura ni importe',
  'client.mortgage.status.review_it': 'Para revisar',
  'client.mortgage.status.above_cap': 'Por encima del tope legal ({importe})',
  'client.mortgage.status.within_cap': 'Dentro del tope',
  'client.mortgage.status.not_checkable': 'No se puede comprobar',
  'client.mortgage.status.depends': 'Depende de un dato que no sabes',
  'client.mortgage.status.out_of_scope': 'Esta revisión no cubre tu tipo de hipoteca',

  'client.mortgage.flag.in_deed': 'Aparece en tu escritura',
  'client.mortgage.flag.not_in_deed': 'No aparece en tu escritura',
  'client.mortgage.flag.unreadable': 'No sabes si aparece',
  'client.mortgage.basis.statute': 'Lo que dice la ley',
  'client.mortgage.basis.case_law': 'Lo que dicen los tribunales · estado a {fecha}',

  'client.mortgage.depends.rate_type':
    'Tu hipoteca es mixta: el tope cambia si se lee como de tipo fijo o variable.',
  'client.mortgage.depends.prepayment_option':
    'Depende de la comisión que fija tu escritura para el tipo variable, que no sabes.',
  'client.mortgage.depends.earlier_deed':
    'La ley de 2019 da a cualquier escritura el derecho del art. 23.6 (disposición transitoria primera, 3), pero no está claro si su tope o la ventana de 2022 a 2024 llegan a una anterior: el total cuenta la lectura más baja.',
  'client.mortgage.depends.rate_revision':
    'Depende de cada cuánto se revisa tu tipo, que no sabes.',
  'client.mortgage.depends.rate_type_and_prepayment_option':
    'Depende de si se lee como de tipo fijo o variable y de la comisión que fija tu escritura, que no sabes.',
  'client.mortgage.depends.rate_type_and_earlier_deed':
    'Depende de si se lee como de tipo fijo o variable y de si el tope de la ley de 2019 o la ventana de 2022 a 2024 llegan a tu escritura, algo que no está claro: el total cuenta la lectura más baja.',
  'client.mortgage.depends.rate_type_and_rate_revision':
    'Depende de si se lee como de tipo fijo o variable y de cada cuánto se revisa tu tipo, que no sabes.',
  'client.mortgage.depends.earlier_deed_and_rate_revision':
    'Depende de si el tope de la ley de 2019 o la ventana de 2022 a 2024 llegan a tu escritura, algo que no está claro, y de cada cuánto se revisa tu tipo: el total cuenta la lectura más baja.',
  'client.mortgage.depends.rate_type_and_earlier_deed_and_rate_revision':
    'Depende de si se lee como de tipo fijo o variable, de si el tope de la ley de 2019 o la ventana de 2022 a 2024 llegan a tu escritura y de cada cuánto se revisa tu tipo: el total cuenta la lectura más baja.',
  'client.mortgage.depends.rate_type_and_fixed_stretch':
    'Tu hipoteca es mixta: el tope cambia si se lee como de tipo fijo o variable y, como fijo, según desde cuándo se cuenten los 10 años del art. 23.7 («los 10 primeros años de vigencia del contrato de préstamo o desde el día que resulta aplicable el tipo fijo»): el total cuenta la lectura más baja.',
  'client.mortgage.depends.rate_type_and_prepayment_option_and_fixed_stretch':
    'Depende de si se lee como de tipo fijo o variable, de la comisión que fija tu escritura, que no sabes, y, como fijo, de desde cuándo se cuenten los 10 años del art. 23.7 («los 10 primeros años de vigencia del contrato de préstamo o desde el día que resulta aplicable el tipo fijo»): el total cuenta la lectura más baja.',
  'client.mortgage.reading.fixed': 'Si se lee como fijo',
  'client.mortgage.reading.variable': 'Si se lee como variable',
  'client.mortgage.reading.option_a': 'Con el 0,15 % durante 5 años',
  'client.mortgage.reading.option_b': 'Con el 0,25 % durante 3 años',
  'client.mortgage.reading.deed_regime': 'Con la norma de la fecha de tu escritura',
  'client.mortgage.reading.lcci_reach': 'Si la ley de 2019 llega a tu escritura',
  'client.mortgage.reading.revised_yearly': 'Si se revisa cada 12 meses o menos',
  'client.mortgage.reading.revised_less_often': 'Si se revisa con menos frecuencia',
  'client.mortgage.reading.from_deed': 'Con los 10 años contados desde la escritura',
  'client.mortgage.reading.from_fixed_rate':
    'Con los 10 años contados desde que se aplica el tipo fijo',

  'client.mortgage.calculation.scope.company':
    'Esta revisión es para la hipoteca que pide una persona sobre su vivienda: un préstamo a una empresa tiene otras reglas, que aquí no se calculan.',
  'client.mortgage.calculation.scope.business_purpose':
    'Esta revisión es para hipotecas sobre una vivienda, con su garaje o trastero: la de un local o un inmueble de un negocio tiene otras reglas, que aquí no se calculan.',
  'client.mortgage.calculation.scope.developer_subrogation':
    'Si te subrogaste en el préstamo del promotor al comprar, los gastos de constituir esa hipoteca los pagó el promotor, no tú: esta revisión no los cubre.',
  'client.mortgage.calculation.scope.multicurrency':
    'Una hipoteca en divisas tiene reglas propias, que esta revisión no cubre.',
  'client.mortgage.calculation.scope.reverse':
    'Una hipoteca inversa tiene reglas propias, que esta revisión no cubre.',
  'client.mortgage.calculation.scope.not_mortgage':
    'Esta revisión es para préstamos con hipoteca: uno sin garantía hipotecaria tiene otras reglas, que aquí no se calculan.',
  'client.mortgage.calculation.item.not_entered':
    'No has metido este importe, así que no se calcula: sin factura ni importe no se estima nada.',

  'client.mortgage.calculation.expenses.statute':
    'La ley pone este gasto a cargo del banco. Lo pagaste tú: {euros}.',
  'client.mortgage.calculation.expenses.transparency_free':
    'La ley dice que el acta notarial previa no se cobra a quien pide el préstamo (art. 15.8). Lo pagaste tú: {euros}.',
  'client.mortgage.calculation.expenses.case_law':
    'Según el reparto que aplica el Tribunal Supremo, al banco le correspondía el {share} de esta factura: {euros}.',
  'client.mortgage.calculation.expenses.case_law_condition':
    'Para que se devuelva hace falta que el banco lo acepte o que un juez anule la cláusula de gastos.',
  'client.mortgage.calculation.expenses.case_law_explained':
    'Según el reparto que aplica el Tribunal Supremo, al banco le correspondía el {share} de esta factura. Aquí aún no se da la cifra: las sentencias en que se apoya no se han comprobado todavía en su texto.',
  'client.mortgage.calculation.expenses.valuation_borrower':
    'Desde el 16-06-2019, la ley pone la tasación a cargo de quien pide el préstamo (art. 14.1.e).',
  'client.mortgage.calculation.expenses.copy_borrower':
    'Las copias de la escritura las paga quien las pide: las tuyas, tú.',
  'client.mortgage.calculation.expenses.purchase':
    'Es un gasto de la compraventa, no del préstamo: esta revisión no lo cuenta.',
  'client.mortgage.calculation.expenses.cancellation':
    'Es un gasto de cancelar la hipoteca, no de constituirla: esta revisión no lo cuenta.',
  'client.mortgage.calculation.expenses.registry_cancellation':
    'Quién paga la inscripción de la cancelación en el registro no está resuelto con claridad: aquí no se da cifra.',
  'client.mortgage.calculation.expenses.ajd_before_2018':
    'El impuesto del préstamo pasó a cargo del banco con las escrituras desde el 10-11-2018 (art. 29 de la ley del impuesto). A tu fecha no aplica. En las anteriores, según las SSTS 147 y 148/2018, la cuota variable la paga quien pide el préstamo y la cuota fija se reparte: la de la escritura matriz, por mitad entre el banco y quien pide el préstamo, y la de cada copia, quien la pide. Esta revisión no lo cuenta.',
  'client.mortgage.calculation.expenses.not_consumer':
    'El reparto del Tribunal Supremo sale de cláusulas en contratos con consumidores: si no pediste la hipoteca como particular, no aplica.',
  'client.mortgage.calculation.expenses.consumer_unknown':
    'Depende de si pediste la hipoteca como particular, para tu casa, que no sabes: el reparto del Tribunal Supremo es para consumidores.',
  'client.mortgage.calculation.expenses.no_clause':
    'Has indicado que tu escritura no tiene cláusula de gastos: si no existe, el reparto del Tribunal Supremo no se aplica igual.',
  'client.mortgage.calculation.expenses.clause_unknown':
    'No sabes si tu escritura tiene cláusula de gastos, y el reparto del Tribunal Supremo parte de ella. Suele estar entre las cláusulas financieras.',
  'client.mortgage.calculation.expenses.transparency_before_lcci':
    'El acta notarial previa existe en las escrituras desde el 16-06-2019: en una anterior, la revisión no sabe a qué concepto corresponde ese cobro.',
  'client.mortgage.calculation.expenses.doubtful_norm':
    'La norma que regula este gasto está pendiente de una condición o de su convalidación: aquí no se da cifra.',
  'client.mortgage.calculation.expenses.mixed':
    'Esta factura incluye también la compraventa sin separarla: sin ese desglose, aquí no se da cifra.',
  'client.mortgage.calculation.expenses.paid_by_bank': 'Lo pagó el banco: no hay nada que contar.',
  'client.mortgage.calculation.expenses.paid_by_bank_blank':
    'Lo has dejado en blanco, como se pide si lo pagó el banco: no hay nada que contar.',
  'client.mortgage.calculation.expenses.no_invoice':
    'Has indicado que no tienes las facturas ni sus importes: sin la factura, este gasto no se puede poner en cifras.',
  'client.mortgage.calculation.expenses.payer_unknown':
    'No sabes quién lo pagó: aquí no se da cifra.',
  'client.mortgage.calculation.expenses.supplied_own_line':
    'La gestoría incluyó {euros} que ya están en su propia línea, la del impuesto o la del registro: se cuentan una sola vez.',
  'client.mortgage.calculation.expenses.supplied_left_out':
    'La gestoría incluyó otros {euros} de pagos hechos por ti que no se identifican: se dejan fuera.',
  'client.mortgage.calculation.expenses.supplied_apart':
    'Los pagos que indicas como hechos por la gestoría, {euros}, superan el total de su factura, así que no van dentro de ella y no se le restan. El impuesto y el registro se cuentan en su propia línea, si los has escrito.',
  'client.mortgage.calculation.expenses.agreement_statute':
    'Has indicado un acuerdo con el banco sobre los gastos: lo que la ley pone a cargo del banco no cambia por un acuerdo (art. 3).',
  'client.mortgage.calculation.expenses.agreement_case_law':
    'Has indicado un acuerdo con el banco sobre los gastos: lo que diga ese acuerdo puede cambiar el reparto, así que aquí no se da cifra.',
  'client.mortgage.calculation.expenses.agreement_ajd':
    'Has indicado un acuerdo con el banco sobre los gastos, y tu escritura es anterior a la ley de 2019: lo que diga ese acuerdo puede cambiar este importe, así que aquí no se da cifra.',
  'client.mortgage.calculation.expenses.agreement_unknown':
    'No sabes si hubo un acuerdo con el banco sobre los gastos: si lo hubo, puede cambiar este importe, así que aquí no se da cifra.',
  'client.mortgage.calculation.expenses.returned':
    'El banco ya te dio {euros} de estos gastos: como no se sabe de cuál, se descuentan enteros de cada total.',

  'client.mortgage.calculation.interest.counted':
    'Interés legal del dinero desde el {from} hasta el {until}: {euros}.',
  'client.mortgage.calculation.interest.not_published':
    'El interés legal de {year} aún no se ha publicado: se cuenta hasta el 31 de diciembre anterior.',
  'client.mortgage.calculation.interest.estimated':
    'No sabes el día del pago: se cuenta desde el de la escritura, como estimación.',
  'client.mortgage.calculation.interest.explained':
    'Según el Tribunal Supremo, a lo que se devuelve se suma el interés legal desde el día de cada pago, por analogía con el art. 1896 del Código Civil. Aquí aún no se calcula: esa sentencia no se ha comprobado todavía en su texto.',
  'client.mortgage.calculation.interest.returned':
    'Como el banco ya te dio una parte y no se sabe cuándo, aquí no se calcula el interés.',
  'client.mortgage.calculation.interest.before_table':
    'El pago es anterior a 1995, donde empieza la tabla de interés legal que se usa aquí: no se calcula el interés.',

  'client.mortgage.calculation.fees.lcci_variable':
    'Con tipo variable, la ley fija como tope el {percent} del capital amortizado en los {years} primeros años (art. 23.5).',
  'client.mortgage.calculation.fees.lcci_fixed_first':
    'Con tipo fijo, la ley fija como tope el 2 % del capital amortizado en los {years} primeros años (art. 23.7).',
  'client.mortgage.calculation.fees.lcci_fixed_after':
    'Con tipo fijo, pasados los {years} primeros años, la ley fija como tope el 1,5 % del capital amortizado (art. 23.7).',
  'client.mortgage.calculation.fees.lcci_fixed_from_fixed_rate':
    'Contados desde el día en que empezó a aplicarse el tipo fijo, el tope es el 2 % del capital amortizado dentro de esos 10 años y el 1,5 % después (art. 23.7). Esta revisión no pregunta ese día: aquí no se puede comprobar el tope.',
  'client.mortgage.calculation.fees.law41_first':
    'Para tu escritura, la Ley 41/2007 fija como tope el 0,5 % del capital amortizado en los {years} primeros años (art. 8).',
  'client.mortgage.calculation.fees.law41_after':
    'Para tu escritura, la Ley 41/2007 fija como tope el 0,25 % del capital amortizado pasados los {years} primeros años (art. 8).',
  'client.mortgage.calculation.fees.law41_fixed':
    'Con tipo fijo, la Ley 41/2007 permite además la compensación por riesgo de tipo de interés que fije la escritura (art. 9): aquí no se puede comprobar el tope.',
  'client.mortgage.calculation.fees.law41_revised_less_often':
    'Si el tipo se revisa con menos frecuencia que cada 12 meses, la Ley 41/2007 permite la compensación por riesgo de tipo de interés que fije la escritura (art. 9): aquí no se puede comprobar el tope.',
  'client.mortgage.calculation.fees.before_2007':
    'Tu escritura es anterior al 09-12-2007: sus comisiones las regía otra norma, que aquí no se comprueba.',
  'client.mortgage.calculation.fees.conversion':
    'Por pasar de variable a fijo, la ley fija como tope el {percent} del capital amortizado en los {years} primeros años (art. 23.6).',
  'client.mortgage.calculation.fees.conversion_no_repayment':
    'Desde el 24-11-2022, pasar de variable a fijo sin amortizar capital no permite cobrar compensación (art. 23.6).',
  'client.mortgage.calculation.fees.conversion_no_repayment_2019':
    'En su redacción de 2019, el art. 23.6 solo limitaba la compensación por lo amortizado: lo cobrado sin amortizar capital no se puede comprobar aquí.',
  'client.mortgage.calculation.fees.after_period':
    'Pasados los {years} primeros años, la ley no permite compensación: el tope es 0 €.',
  'client.mortgage.calculation.fees.window':
    'Entre el 24-11-2022 y el 31-12-2024 no se podía cobrar compensación por amortizar una hipoteca de tipo variable o pasarla a fijo (Real Decreto-ley 19/2022, disposición adicional primera).',
  'client.mortgage.calculation.fees.already_fixed':
    'Tu hipoteca ya era de tipo fijo: no hay paso de variable a fijo que comprobar.',
  'client.mortgage.calculation.fees.earlier_deed_novation':
    'Tu escritura es anterior al 16-06-2019 y este cambio queda fuera de lo que la ley de 2019 dice para ellas: aquí no se comprueba.',
  'client.mortgage.calculation.fees.doubtful_norm':
    'La norma que fija este tope está pendiente de una condición o de su convalidación: aquí no se comprueba.',
  'client.mortgage.calculation.fees.above_cap':
    'Sobre {principal} amortizados, el tope es {cap}. Te cobraron {charged}: {over} por encima del tope.',
  'client.mortgage.calculation.fees.within_cap':
    'Sobre {principal} amortizados, el tope es {cap}. Te cobraron {charged}: no pasa del tope.',
  'client.mortgage.calculation.fees.deed_lower':
    'Tu escritura fija una compensación del {percent}, por debajo del tope de la ley: es lo más que se puede cobrar.',
  'client.mortgage.calculation.fees.financial_loss':
    'La ley también limita la compensación a la pérdida que sufre el banco (art. 23.8), que aquí no se puede calcular.',
  'client.mortgage.calculation.fees.subrogation':
    'Si el nuevo banco la pasó además a tipo fijo, se aplica el tope de ese cambio, que es más bajo.',
  'client.mortgage.calculation.fees.unused_premium':
    'Al cancelar la hipoteca entera, la ley dice que tienes derecho a la parte de la prima del seguro accesorio que no se ha consumido (art. 23.3). Aquí no se calcula.',

  'client.mortgage.calculation.flags.floor_statute':
    'Desde el 16-06-2019, la ley prohíbe que una hipoteca de tipo variable tenga un límite a la baja del interés (art. 21.3). Tu escritura fija un tipo mínimo del {floor}.',
  'client.mortgage.calculation.flags.floor_statute_no_figure':
    'Desde el 16-06-2019, la ley prohíbe que una hipoteca de tipo variable tenga un límite a la baja del interés (art. 21.3).',
  'client.mortgage.calculation.flags.floor_statute_mixed':
    'Desde el 16-06-2019, la ley prohíbe un límite a la baja del interés en el tramo variable de una hipoteca (art. 21.3). Tu escritura fija un tipo mínimo del {floor}.',
  'client.mortgage.calculation.flags.floor_statute_mixed_no_figure':
    'Desde el 16-06-2019, la ley prohíbe un límite a la baja del interés en el tramo variable de una hipoteca (art. 21.3).',
  'client.mortgage.calculation.flags.floor_fixed':
    'Con tipo fijo, un límite a la baja del interés no cambia nada.',
  'client.mortgage.calculation.flags.floor_case_law':
    'Tu escritura fija un tipo mínimo del {floor}. Sobre las cláusulas suelo anteriores a 2019, el Tribunal de Justicia de la Unión Europea dice que el juez examina si se explicaron con claridad y qué efectos tiene: depende de cada caso y de un juez.',
  'client.mortgage.calculation.flags.floor_case_law_no_figure':
    'Sobre las cláusulas suelo anteriores a 2019, el Tribunal de Justicia de la Unión Europea dice que el juez examina si se explicaron con claridad y qué efectos tiene: depende de cada caso y de un juez.',
  'client.mortgage.calculation.flags.floor_zero':
    'Que el interés nunca sea negativo no es una cláusula suelo: desde el 16-06-2019, la ley exige que no lo sea (art. 21.4).',
  'client.mortgage.calculation.flags.irph':
    'Según el Tribunal de Justicia de la Unión Europea, el juez examina caso por caso si el IRPH se explicó con claridad; hay más preguntas pendientes ante ese tribunal. Depende de cada caso y de un juez.',
  'client.mortgage.calculation.flags.default_interest_lcci':
    'Desde el 16-06-2019, la ley fija el interés de demora: el ordinario más 3 puntos (art. 25).',
  'client.mortgage.calculation.flags.default_interest_lcci_differs':
    'Tu escritura dice {default} con un ordinario del {ordinary}: por ley serían {legal}.',
  'client.mortgage.calculation.flags.default_interest_lcci_matches':
    'Tu escritura dice {default} con un ordinario del {ordinary}: coincide con lo que da la ley ({legal}).',
  'client.mortgage.calculation.flags.default_interest_lh114':
    'Entre el 15-05-2013 y el 15-06-2019, en un préstamo para comprar tu vivienda habitual con hipoteca sobre ella, la ley limitaba el interés de demora a tres veces el interés legal del dinero (art. 114 de la Ley Hipotecaria).',
  'client.mortgage.calculation.flags.default_interest_lh114_above':
    'Tu escritura dice {default}: más que tres veces el interés legal más alto de esos años ({limit}).',
  'client.mortgage.calculation.flags.default_interest_lh114_earlier':
    'Tu escritura es anterior al 15-05-2013. La Ley 1/2013 aplica el límite del art. 114 de la Ley Hipotecaria, tres veces el interés legal del dinero, a los intereses de demora de los préstamos con hipoteca sobre vivienda habitual constituidos antes de esa fecha: a los que se devenguen desde entonces y a los ya devengados que no se hubieran pagado (disposición transitoria segunda). Aquí no se da cifra.',
  'client.mortgage.calculation.flags.default_interest_case_law':
    'Para las escrituras anteriores al 16-06-2019 con consumidores, el Tribunal Supremo toma como referencia el interés ordinario más 2 puntos para valorar el de demora, y el Tribunal de Justicia de la Unión Europea dice que ese criterio no es contrario al Derecho europeo. Depende de un juez.',
  'client.mortgage.calculation.flags.default_interest_case_law_above':
    'Tu escritura dice {default} con un ordinario del {ordinary}: más que esa referencia ({reference}).',
  'client.mortgage.calculation.flags.early_termination':
    'La ley fija lo mínimo que tiene que deberse para que el banco pueda pedir todo el préstamo: en la primera mitad del plazo, el 3 % del capital o 12 cuotas mensuales; en la segunda, el 7 % o 15 cuotas; y antes, un mes de aviso para pagar (art. 24).',
  'client.mortgage.calculation.flags.early_termination_earlier_deed':
    'A las escrituras anteriores al 16-06-2019 se les aplican hoy esos mínimos, salvo que su cláusula sea más favorable para ti (disposición transitoria primera, 4).',
  'client.mortgage.calculation.flags.early_termination_fewer':
    'Cuotas impagadas que pide tu escritura: {instalments}, menos de las que fija la ley.',
  'client.mortgage.calculation.flags.early_termination_case_law':
    'Sobre las cláusulas de vencimiento anticipado de escrituras anteriores a 2019 hay criterio del Tribunal de Justicia de la Unión Europea; cómo se aplica a la tuya depende de un juez.',
  'client.mortgage.calculation.flags.rounding_up':
    'Un redondeo que solo va al alza siempre favorece al banco. La ley de consumidores se ocupa de los redondeos al alza (art. 87.5 del texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios); aquí no se valora tu cláusula.',
  'client.mortgage.calculation.flags.opening_fee_amount':
    'Tu escritura fija una comisión de apertura de {fee}.',
  'client.mortgage.calculation.flags.opening_fee_share': 'Es el {share} del capital del préstamo.',
  'client.mortgage.calculation.flags.opening_fee_duplicate':
    'Desde el 16-06-2019, la ley no permite cobrar aparte por servicios que ya cubre la comisión de apertura, como el estudio o la tramitación (art. 14.4).',
  'client.mortgage.calculation.flags.opening_fee_case_law':
    'Sobre la comisión de apertura, el Tribunal de Justicia de la Unión Europea dice que el juez examina caso por caso si se explicó con claridad; depende de un juez.',
  'client.mortgage.calculation.flags.insurance_tied':
    'La ley regula cuándo el banco puede pedirte un seguro u otro producto para darte el préstamo y te deja contratar ese seguro con otra entidad (art. 17).',
  'client.mortgage.calculation.flags.insurance_before_lcci':
    'Tu escritura es anterior al 16-06-2019, cuando la ley empezó a prohibir las ventas vinculadas (art. 17). Desde 2012, la Orden EHA/2899/2011 obligaba a informar de si cada servicio vinculado podía contratarse por separado y en qué condiciones (art. 12): aquí no se valora.',

  'client.mortgage.calculation.information.fein_timing':
    'Desde el 16-06-2019, el banco te entrega la ficha europea de información normalizada (FEIN) y la ficha de advertencias (FiAE) al menos 10 días naturales antes de la escritura (arts. 14 y 15).',
  'client.mortgage.calculation.information.transparency_act':
    'Como tarde el día anterior a la escritura, el notario te asesora y lo deja en un acta que no se te cobra, y la escritura lo menciona (art. 15).',
  'client.mortgage.calculation.information.handwritten_statement':
    'Entre el 15-05-2013 y el 15-06-2019, si pediste la hipoteca como persona física, sobre una vivienda o para comprar o conservar un terreno o un edificio, y tenía límites a la variación del tipo, como un suelo y un techo, «en los cuales el límite de variabilidad a la baja sea inferior al límite de variabilidad al alza», un instrumento de cobertura del riesgo de tipo de interés o se concedía en divisas, la escritura debía llevar una expresión escrita a mano en la que constaba que te habían advertido de sus riesgos (art. 6 de la Ley 1/2013).',
  'client.mortgage.calculation.information.limitation_rule':
    'Según el Tribunal de Justicia de la Unión Europea, el plazo para pedir lo pagado por una cláusula de gastos puede empezar a contar cuando es firme la sentencia que la anula, salvo que el banco pruebe que ya se podía conocer antes que la cláusula no era válida (C-561/21). Es el criterio, no un cálculo de tu caso.',
  'client.mortgage.calculation.information.prior_step_439bis':
    'Desde el 03-04-2025, la ley regula un paso previo concreto antes de acudir a un juzgado por cláusulas de una hipoteca (art. 439 bis de la Ley de Enjuiciamiento Civil). En el enlace tienes el texto de la ley.',
  'client.mortgage.calculation.information.loan_assignment':
    'Desde el 08-10-2026, el Real Decreto-ley 29/2026 añade a la ley un art. 25 bis: si el banco cede tu préstamo a otro, conservas frente al nuevo titular lo que podías oponer al banco, y se te tiene que informar de la cesión salvo que el banco, de acuerdo con el nuevo titular, siga prestando los servicios del préstamo (art. 25 bis.3).',
  'client.mortgage.calculation.information.loan_assignment_pending':
    'Está pendiente de convalidación.',
  'client.mortgage.calculation.information.complaints_service':
    'El Servicio de Reclamaciones del Banco de España atiende consultas y quejas sobre bancos (art. 30 de la Ley 44/2002), y las oficinas públicas de consumo informan gratis.',

  'client.mortgage.info.fein_timing': 'La información antes de la escritura',
  'client.mortgage.info.handwritten_statement': 'La expresión escrita a mano',
  'client.mortgage.info.limitation_rule': 'Desde cuándo cuenta el plazo',
  'client.mortgage.info.prior_step_439bis': 'El paso previo del art. 439 bis',
  'client.mortgage.info.loan_assignment': 'Si el banco cede tu préstamo',
  'client.mortgage.info.complaints_service': 'El Banco de España',
  'client.mortgage.info.as_of': 'Estado a {fecha}.',

  'client.mortgage.unchecked.clause_transparency':
    'Si las cláusulas de tu escritura se explicaron con claridad y son válidas',
  'client.mortgage.unchecked.floor_irph_paid':
    'Cuánto supusieron en tus cuotas una cláusula suelo o el IRPH',
  'client.mortgage.unchecked.time_limits': 'Los plazos de tu caso',
  'client.mortgage.unchecked.novations':
    'Los gastos de novaciones y subrogaciones anteriores a 2019',
  'client.mortgage.unchecked.insurance': 'Los seguros ligados a la hipoteca y lo que cuestan',
  'client.mortgage.unchecked.purchase':
    'Los gastos de la compraventa: su notaría, su registro y su gestoría',
  'client.mortgage.unchecked.purchase_taxes':
    'Los impuestos de la compra (ITP o IVA), la plusvalía y el IRPF',

  'client.mortgage.norm.in_force': 'en vigor',
  'client.mortgage.norm.pending_validation': 'pendiente de convalidación',
  'client.mortgage.norm.repealed': 'derogada el {fecha}',
  'client.mortgage.norm.draft': 'en tramitación: no se aplica',
  'client.mortgage.norm.conditional': 'pendiente de una condición',
  'client.mortgage.source.since': 'con efectos desde el {desde}',
  'client.mortgage.source.between': 'con efectos del {desde} al {hasta}',
  'client.mortgage.source.checked': 'estado a {fecha}',
  'client.mortgage.source.case_law_unverified': 'sin comprobar en el texto de la sentencia',
  'client.mortgage.source.official_data': 'dato oficial',
  'client.mortgage.source.statute': 'norma',

  'client.mortgage.answer.yes': 'Sí',
  'client.mortgage.answer.no': 'No',
  'client.mortgage.answer.unknown': 'No lo sé',

  'client.mortgage.letter.bank': 'Banco',
  'client.mortgage.letter.reference': 'Número de préstamo',
  'client.mortgage.letter.regards': 'Un saludo.',
  'client.mortgage.letter.about':
    'Te escribo por mi préstamo hipotecario, formalizado en la escritura del {fecha}.',
  'client.mortgage.letter.documents.title': 'Petición de documentación de mi hipoteca',
  'client.mortgage.letter.documents.ask': 'Te pido una copia de estos documentos:',
  'client.mortgage.letter.documents.deed': 'La escritura del préstamo hipotecario.',
  'client.mortgage.letter.documents.invoices':
    'Las facturas de notaría, registro, gestoría y tasación que se pagaron al constituir la hipoteca.',
  'client.mortgage.letter.documents.tax':
    'La liquidación del impuesto de actos jurídicos documentados (AJD) del préstamo.',
  'client.mortgage.letter.documents.fein':
    'La Ficha Europea de Información Normalizada (FEIN) y la Ficha de Advertencias Estandarizadas (FiAE) que se me entregaron antes de la escritura.',
  'client.mortgage.letter.documents.prepayment':
    'La liquidación de cada amortización anticipada que haya hecho, si la hubo.',
  'client.mortgage.letter.documents.missing':
    'Si alguno de ellos no existe en mi caso o no lo tienes, te pido que me lo indiques.',
  'client.mortgage.letter.documents.reply':
    'Puedes enviármelos por escrito o en formato electrónico, por el medio que uses para comunicarte conmigo.',
  'client.mortgage.letter.documents.filename': 'eslojusto-carta-documentacion-hipoteca.pdf',
  'client.mortgage.letter.amounts.title': 'Revisión de los importes de mi hipoteca que fija la ley',
  'client.mortgage.letter.amounts.intro':
    'Estos son los importes que pagué y la norma que se aplica a cada uno:',
  'client.mortgage.letter.amounts.expense':
    '{gasto}: pagué {importe}. La ley pone este gasto a cargo del banco.',
  'client.mortgage.letter.amounts.not_chargeable':
    '{gasto}: pagué {importe}. La ley dice que esta acta no se cobra a quien pide el préstamo.',
  'client.mortgage.letter.amounts.returned':
    'De los gastos de la constitución ya me diste {importe}, sin indicar de cuáles: descontados enteros de los que la ley pone a cargo del banco, quedan {resto}.',
  'client.mortgage.letter.amounts.fee':
    '{operacion} del {fecha}: me cobraste {cobrado} de comisión. Sobre {capital} de capital amortizado, el tope que fija la ley es de {tope}, así que la comisión pasa de ese tope en {diferencia}.',
  'client.mortgage.letter.amounts.lowest':
    'El tope de esta comisión depende de un dato que admite más de una lectura: estas cifras son las de la que da menos diferencia.',
  'client.mortgage.letter.amounts.ask': 'Te pido que lo revises y me respondas.',
  'client.mortgage.letter.amounts.filename': 'eslojusto-carta-importes-hipoteca.pdf',

  'client.mortgage.report.title': 'Revisión de los gastos y comisiones de tu hipoteca',
  'client.mortgage.report.intro':
    'Este informe compara los gastos y comisiones de tu hipoteca con lo que dicen la ley y los tribunales, partida por partida, con los datos que confirmaste en la revisión. Lo que dice la ley y lo que depende de un juez van siempre por separado y no se suman. Informa sobre la ley y no es asesoramiento jurídico.',
  'client.mortgage.report.footer':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Normas y criterios según su estado el {fecha}.',
  'client.mortgage.report.filename': 'eslojusto-informe-hipoteca.pdf',
  'client.mortgage.report.your_data': 'Tus datos',
  'client.mortgage.report.no_figure': 'Sin importe',
  'client.mortgage.report.deed_on': 'Fecha de la escritura',
  'client.mortgage.report.loan_amount': 'Capital del préstamo',
  'client.mortgage.report.consumer': 'La pediste como particular, para tu casa',
  'client.mortgage.report.rate_type': 'Tipo de interés',
  'client.mortgage.report.rate.fixed': 'Fijo',
  'client.mortgage.report.rate.variable': 'Variable',
  'client.mortgage.report.rate.mixed': 'Mixto',
  'client.mortgage.report.revision': 'Revisión del tipo',
  'client.mortgage.report.revision_months': 'Cada {meses} meses',
  'client.mortgage.report.expenses_clause': 'Cláusula de gastos en la escritura',
  'client.mortgage.report.expenses_clause.present': 'La tiene',
  'client.mortgage.report.expenses_clause.absent': 'No la tiene',
  'client.mortgage.report.expenses_clause.unknown': 'No lo sé',
  'client.mortgage.report.invoice': '{importe} · {pagador}',
  'client.mortgage.report.invoice_mixed': '{importe} · {pagador} · incluye la compraventa',
  'client.mortgage.report.paid_by.me': 'lo pagaste tú',
  'client.mortgage.report.paid_by.bank': 'lo pagó el banco',
  'client.mortgage.report.paid_by.unknown': 'no sabes quién lo pagó',
  'client.mortgage.report.paid_on': 'Día del pago',
  'client.mortgage.report.agreement': 'Acuerdo con el banco sobre los gastos',
  'client.mortgage.report.returned': 'Lo que el banco ya te dio de los gastos',
  'client.mortgage.report.operation': '{fecha}: {capital} amortizados, {comision} de comisión',
  'client.mortgage.report.prepayment_option':
    'Comisión que fija tu escritura para el tipo variable',
  'client.mortgage.report.prepayment_option.a_015_5y': '0,15 % durante 5 años',
  'client.mortgage.report.prepayment_option.b_025_3y': '0,25 % durante 3 años',
  'client.mortgage.report.prepayment_option.unknown': 'No lo sé',
  'client.mortgage.report.summary': 'Resumen',
  'client.mortgage.report.total_statute': 'Por ley',
  'client.mortgage.report.total_not_chargeable':
    'Aparte, el acta notarial previa, que no debía cobrarse',
  'client.mortgage.report.total_case_law': 'Según el reparto del Tribunal Supremo',
  'client.mortgage.report.total_interest': 'Interés legal hasta el {fecha}',
  'client.mortgage.report.total_interest_estimated':
    'Interés legal hasta el {fecha}, contado en parte desde la escritura como estimación',
  'client.mortgage.report.case_law_condition':
    'El reparto del Tribunal Supremo es para escrituras anteriores al 16-06-2019 de un consumidor. Para que se devuelva hace falta que el banco lo acepte o que un juez anule la cláusula de gastos.',
  'client.mortgage.report.total_fees': 'Comisiones por encima del tope legal',
  'client.mortgage.report.fees_up_to':
    'Alguna comisión depende de un dato que admite más de una lectura: la más alta da {maximo} por encima del tope. Aquí cuenta la más baja.',
  'client.mortgage.report.totals_apart':
    'Estas cifras no se suman: lo que dice la ley no depende de un juez, y el reparto del Tribunal Supremo sí.',
  'client.mortgage.report.expenses': 'Gasto por gasto',
  'client.mortgage.report.interest_by_year': 'Interés legal sobre la parte del banco, año por año:',
  'client.mortgage.report.interest_year': '{anio}: {dias} días al {tipo}',
  'client.mortgage.report.fees': 'Comisiones',
  'client.mortgage.report.today': 'Si devolvieras capital hoy',
  'client.mortgage.report.today_intro':
    'Lo más que tu banco puede cobrarte hoy como compensación por amortizar capital, con lo que dicen tu escritura y la ley. Va con un ejemplo de {ejemplo} amortizados: la cifra crece en proporción a lo que devuelvas.',
  'client.mortgage.report.today_cap':
    'Tope de hoy: el {porcentaje} del capital amortizado, {importe} por cada {ejemplo}.',
  'client.mortgage.report.today_nothing': 'Tope de hoy: 0 €. No se puede cobrar compensación.',
  'client.mortgage.report.today_next': 'Desde el {fecha}, el tope de la ley pasa al {porcentaje}.',
  'client.mortgage.report.flags': 'Cláusulas de tu escritura',
  'client.mortgage.report.flags_note':
    'Qué dicen la ley o los tribunales de cada cláusula, con su fuente y, si es un criterio de los tribunales, la fecha de su estado. Aquí no se valora tu cláusula.',
  'client.mortgage.report.sources': 'Las normas y criterios, y su estado',
  'client.mortgage.report.information': 'Para que lo sepas',
  'client.mortgage.report.unchecked': 'Lo que esta revisión no mira',
  'client.mortgage.report.channels': 'Dónde informarte gratis',
  'client.mortgage.report.channels_text':
    'En el Portal del Cliente Bancario del Banco de España, en el Servicio de Reclamaciones del Banco de España, y en las oficinas municipales de información al consumidor (OMIC) y los servicios de consumo de tu comunidad autónoma.',

  'client.mortgage.error.missing_value': 'Falta este dato',
  'client.mortgage.error.missing_choice': 'Elige una respuesta',
  'client.mortgage.error.invalid_date': 'La fecha no es válida',
  'client.mortgage.error.invalid_amount': 'No se entiende la cifra: escríbela como 1.234,56',
  'client.mortgage.error.invalid_rate': 'No se entiende el porcentaje: escríbelo como 3,25',
  'client.mortgage.error.invalid_count': 'Escribe un número entero, como 12',
  'client.mortgage.error.in_future': 'Esa fecha aún no ha llegado',
  'client.mortgage.error.before_table': 'Esta revisión empieza en las escrituras de 1995',
  'client.mortgage.error.before_deed': 'Esa fecha es anterior a la escritura',
  'client.mortgage.error.amount_range': 'Escribe una cifra mayor que 0 y no más de 1.000.000',
  'client.mortgage.error.percent_range': 'Escribe un porcentaje entre 0 y 30',
  'client.mortgage.error.count_range': 'Escribe un número entre 1 y 600',
  'client.mortgage.error.not_agency': 'Solo la factura de la gestoría lleva pagos hechos por ti',
  'client.mortgage.documents.mark_derived':
    'Sale de lo leído en tus documentos · confianza {nivel}',
  'client.mortgage.documents.quote.expensesClause': 'Lo que dice tu escritura sobre los gastos',
  'client.mortgage.documents.quote.floor': 'Lo que dice tu escritura sobre el tipo mínimo',
  'client.mortgage.documents.quote.irph': 'Lo que dice tu escritura sobre el índice',
  'client.mortgage.documents.quote.defaultInterest':
    'Lo que dice tu escritura sobre el interés de demora',
  'client.mortgage.documents.quote.earlyTermination':
    'Lo que dice tu escritura sobre el vencimiento anticipado',
  'client.mortgage.documents.quote.openingFee':
    'Lo que dice tu escritura sobre la comisión de apertura',
  'client.mortgage.documents.quote.roundingUp':
    'Lo que dice tu escritura sobre el redondeo del tipo',
  'client.mortgage.documents.quote.insuranceRequired':
    'Lo que dice tu escritura sobre seguros u otros productos',
  'client.mortgage.documents.quote.operation':
    'Lo que dice tu escritura sobre amortizar antes de tiempo',
  'client.mortgage.documents.quote_note':
    'Copiado tal cual de tu escritura (de una cláusula muy larga, solo su comienzo): léelo y confirma con él lo que marcas aquí.',
  'client.mortgage.documents.clauses':
    'Cláusulas encontradas en tu escritura: {clausulas}. Cada una aparece copiada tal cual junto a su pregunta: léela y confirma allí tu respuesta.',
  'client.mortgage.documents.clause.floor_clause': 'tipo mínimo (cláusula suelo)',
  'client.mortgage.documents.clause.irph': 'índice IRPH',
  'client.mortgage.documents.clause.euribor': 'índice Euríbor',
  'client.mortgage.documents.clause.default_interest': 'interés de demora',
  'client.mortgage.documents.clause.early_termination': 'vencimiento anticipado',
  'client.mortgage.documents.clause.rounding_up': 'redondeo del tipo',
  'client.mortgage.documents.clause.opening_fee': 'comisión de apertura',
  'client.mortgage.documents.clause.prepayment_fee': 'comisión por amortizar antes de tiempo',
  'client.mortgage.documents.clause.expenses_clause': 'gastos',
  'client.mortgage.documents.clause.insurance_required': 'seguros u otros productos exigidos',
  'client.mortgage.documents.default_points':
    'El interés de demora sale de sumar al interés inicial los puntos que fija la escritura: compruébalo.',
  'client.mortgage.documents.opening_percent':
    'La comisión de apertura sale del porcentaje que fija la escritura sobre el capital: compárala con lo que te cobraron.',
  'client.mortgage.documents.invoices':
    'Cada factura leída se ha pasado a la hoja de su concepto (notaría, registro, gestoría, tasación, impuesto): compara cada importe con tu factura.',
  'client.mortgage.documents.invoices_added':
    'Había varias facturas del mismo concepto y se han sumado en su hoja: compruébalo.',
  'client.mortgage.documents.invoices_left_out':
    'Alguna factura cobra algo que esta revisión no cuenta (la compraventa, una copia o una cancelación) o no dice qué cobra, así que no se ha pasado: si es de la hipoteca, escribe su importe a mano.',
  'client.mortgage.documents.agency_supplied_apart':
    'La gestoría pagó por ti el impuesto o el registro aparte de su factura, en su liquidación de gastos, así que no se le han restado: si no has subido el modelo 600 o la factura del registro, escribe ese importe en su hoja.',
  'client.mortgage.documents.ajd_lender_paid':
    'Según el modelo 600, el impuesto del préstamo lo pagó el banco, así que no se ha pasado como gasto tuyo.',
  'client.mortgage.documents.operations_many':
    'Tus documentos traen varias amortizaciones o cambios: se ha pasado el más reciente. Si quieres revisar otro, cámbialo.',
  'client.mortgage.documents.rows_cut':
    'Tus documentos traen más cláusulas o facturas de las que se leen de una vez: compara cada hoja con tus documentos.',
  'client.mortgage.documents.check.invoice_parts_do_not_sum':
    'En alguna factura, la base, el IVA y los suplidos no suman el total: compara su importe con la factura.',
  'client.mortgage.documents.check.invoice_mixes_purchase_and_loan':
    'Una factura de notaría o de registro cobra juntas la compraventa y la hipoteca, sin separarlas: está marcada así en su hoja, y la revisión no le pone cifra.',
  'client.mortgage.documents.check.duplicate_supplied_amount':
    'La gestoría cobra como suplido el impuesto o el registro por el mismo importe que otro documento que has subido: puede ser el mismo pago contado dos veces. Revisa la hoja de la gestoría.',
  'client.mortgage.documents.check.ajd_purchase_not_loan':
    'El modelo 600 que has subido es el de la compraventa, no el del préstamo, así que no se ha pasado como impuesto de la hipoteca.',
  'privacy.bills.summary':
    'Las revisiones de tus facturas funcionan igual: lo que escribes se calcula en tu navegador y no se guarda. Sus preguntas no piden tu nombre, tu DNI, el código de tu suministro (CUPS), tu número de cuenta ni el nombre de tu comercializadora o tu operador; del suministro, solo el código postal, para saber si la revisión cubre tu territorio.',
  'privacy.bills.data_review': 'Lo que escribes en las revisiones de tus facturas',
  'privacy.bills.data_review_where':
    'Solo en tu navegador, mientras la página está abierta. El código postal, las fechas, las potencias, los consumos y los importes de tu factura de la luz, y las fechas y los importes de tu permanencia y tu baja, se calculan en tu dispositivo y no se envían a ningún servidor ni se guardan. Al cerrar o recargar la página, desaparecen.',
  'privacy.bills.data_year': 'Tu año de facturas de la luz',
  'privacy.bills.data_year_where':
    'Si revisas varias facturas de la luz, cada una con sus respuestas se queda en la memoria de la pestaña para sumarlas como «tu año». No se escribe en tu dispositivo ni sale de él, salvo durante el pago, como se explica más abajo; al cerrar o recargar la pestaña, desaparece.',
  'privacy.bills.tracked_sheets': 'En las revisiones de tus facturas',
  'privacy.bills.tracked_sheets_what':
    'Lo mismo que en el finiquito con cada una de sus hojas, de tu suministro o tu permanencia al resultado: que abres cada una, cuánto tardas en tramos y si vuelves atrás. Si un dato no se acepta, el nombre del campo y qué comprobación no pasó, por ejemplo «fecha de cargo», nunca lo que escribiste. Las preguntas del bono social que solo ve quien lo tiene no se miden: ni que las abres ni sus errores. Qué pregunta frecuente abres.',
  'privacy.bills.tracked_scope': 'Si tu factura o tu baja quedan fuera de la revisión',
  'privacy.bills.tracked_scope_what':
    'El motivo, de una lista cerrada: un suministro en Canarias, Ceuta o Melilla, de más de 15 kW, con otra tarifa de acceso que la 2.0TD o con placas solares que vierten a la red, o una factura emitida antes del 12-06-2026; o, en la permanencia, una baja pedida antes de 2022.',
  'privacy.bills.tracked_review': 'Al revisar tu factura de la luz',
  'privacy.bills.tracked_review_what':
    'Si es PVPC o mercado libre y si la comercializadora es de referencia, otra o no lo sabes, nunca su nombre. Qué tipos de línea no cuadran, por ejemplo el alquiler del contador o el IVA, cada uno una vez, nunca su concepto ni su importe, y nunca la del bono social, que diría que lo tienes; si alguna línea cobra de menos, si algún resultado espera un dato oficial y si una diferencia se repite en cada factura. Nunca el código de tu suministro ni su huella, un importe, una fecha ni el nombre de tu comercializadora.',
  'privacy.bills.tracked_telecom': 'Al revisar tu permanencia y tu baja',
  'privacy.bills.tracked_telecom_what':
    'De la permanencia, del cambio de condiciones y de los cobros después de la baja, su resultado en un código, por ejemplo «por encima de lo que permite la norma». Nunca un importe, una fecha ni el nombre del operador.',
  'privacy.bills.data_documents': 'Las facturas y los contratos de luz, móvil o internet que subes',
  'privacy.bills.data_documents_where':
    'Solo si eliges subirlos y das tu consentimiento: tus facturas de la luz, su contrato o un aviso de cambio de precio, o el contrato y las facturas de tu móvil o internet. Siguen el mismo camino que los demás documentos, por el mismo servidor en España y el mismo modelo en la Unión Europea, y tampoco se guardan. Una factura de la luz lleva tu nombre, tu dirección, el código de tu suministro (CUPS) y parte de tu número de cuenta (IBAN); una de móvil o internet, también tus números de teléfono. El modelo tiene orden de no copiar nombres de personas, DNI, NIE, direcciones, teléfonos, correos, cuentas, números de tarjeta, de cliente o de contrato, IMEI ni firmas: ni el IBAN ni tu nombre se copian. De la dirección solo copia el código postal, y sí copia el nombre de la comercializadora o del operador. El CUPS lo lee el modelo, pero el servidor lo convierte en una huella, un código corto que solo sirve para reconocer una misma factura subida dos veces, y solo esa huella vuelve a tu navegador: el CUPS no sale del servidor.',
  'privacy.bills.data_letters': 'Los datos de las cartas de tus facturas',
  'privacy.bills.data_letters_where':
    'Lo que añades a las cartas (tu nombre, tu DNI o NIE, la comercializadora o el operador, el número de contrato o de cliente y la localidad) solo rellena la carta en tu navegador. Las cartas no salen de tu dispositivo ni se guardan.',
  'privacy.bills.consent':
    'En las facturas, los documentos llevan tus datos personales y el código de tu suministro. Por eso también te pedimos tu consentimiento explícito antes de subirlos, con la misma base jurídica. Quien sube los documentos no puede consentir por otras personas: sus datos se tratan por interés legítimo (art. 6.1.f del RGPD), solo mientras el modelo lee, y ni se copian ni se guardan.',
  'privacy.bills.tracked_documents': 'Al leer documentos de tus facturas',
  'privacy.bills.tracked_documents_what':
    'La lectura de las facturas y los contratos no envía ningún aviso. Cuando no queda ninguna factura leída por revisar, de «tu año»: cuántas facturas cuenta, en un tramo (1, de 2 a 3, de 4 a 6, de 7 a 12, o 13 o más); lo que suman por encima de la norma, en tramos (cero, menos de 100 €, de 100 a 500 €, de 500 a 2.000 € o más); si se te ofreció el pase, si ves el informe con él, cuántas veces lo completas y cuánto tardas, en tramos. Al descargar, si es el informe o qué carta es y, de una carta, si rellenaste ninguno, alguno o todos sus datos, nunca cuáles. Nunca nada de lo que ponen los documentos ni de lo que escribes en las cartas.',
  'legal_notice.bills': 'Las revisiones de tus facturas',
  'legal_notice.bills.does':
    'Para una factura de la luz de un hogar con la tarifa 2.0TD, de hasta 15 kW, en la Península o Baleares y emitida desde el 12-06-2026, comprueba línea por línea si sus cuentas cuadran con tus propios precios y con lo que fija la norma: días, potencia, energía, peajes y cargos, impuestos de la fecha, alquiler del contador, bono social y cargos que tu tarifa no admite. Para un contrato de móvil o internet, calcula la penalización que permite la ley si te vas antes, si un cambio de condiciones te deja irte sin ella y si te cobran días de después de la baja. Cada resultado lleva la norma o la tabla oficial de la que sale.',
  'legal_notice.bills.does_not':
    'No compara ofertas ni dice qué tarifa o qué potencia contratar: para comparar ofertas, la CNMC tiene un comparador oficial. No recalcula la energía del PVPC hora a hora, porque haría falta tu consumo de cada hora. No cubre Canarias, Ceuta ni Melilla, ni facturas emitidas antes del 12-06-2026. No pide nombre, DNI, el código de tu suministro ni número de cuenta. Informa sobre la norma y no es asesoramiento jurídico.',
  'legal_notice.bills.beta':
    'Es una sección en pruebas: puede tener errores mientras se revisa con casos reales. Si ves una cifra que no cuadra con la norma, puedes escribir a',
  'legal_notice.bills.pass':
    'En las facturas de la luz, el mismo pase permite revisar tu año entero y descargar un informe en PDF con cada factura y, si alguna línea pasa de la norma, la carta que pide la factura rectificativa; en la permanencia, el informe de tu baja y, si la penalización pasa de lo que permite la norma, la carta que pide revisarla. Se generan en tu dispositivo. La carta que comunica tu baja sin penalización tras un cambio de condiciones se descarga gratis. El pase vale para cualquier revisión durante sus {dias} días.',
  'bills.crumb': 'Facturas',
  'bills.title': 'Factura de la luz y permanencia del móvil o internet',
  'bills.description':
    'Tu factura de la luz línea por línea frente a tus precios y a la norma, y la penalización y la baja de tu contrato de móvil o internet.',
  'bills.h1': 'Tus facturas, frente a la norma',
  'bills.note': 'Lo que escribes no sale de tu dispositivo.',
  'bills.hub.label': 'Facturas',
  'bills.hub.electricity': 'Luz',
  'bills.hub.electricity_situation':
    'Te llega la factura de la luz: cada línea frente a tus precios y a la norma',
  'bills.hub.electricity_citation': 'Real Decreto 88/2026 · Ley 38/1992 · Ley 37/1992',
  'bills.hub.telecom': 'Permanencia',
  'bills.hub.telecom_situation':
    'Te vas de tu compañía de móvil o internet: la penalización y lo que te cobran',
  'bills.hub.telecom_citation': 'Ley 11/2022 · TRLGDCU, art. 62.5 · Real Decreto 899/2009',
  'bills.hub.renewal': 'Renovación',
  'bills.hub.renewal_situation':
    'Te llega la carta de renovación de tu contrato de luz: lo que cambia, qué es regulado y qué dice la norma del aviso',
  'bills.hub.renewal_citation': 'Real Decreto 88/2026 · Real Decreto-ley 25/2026',
  'bills.lead':
    'Tres revisiones: tu factura de la luz, línea por línea; la carta de renovación de tu contrato de luz, y la penalización y la baja de tu contrato de móvil o internet.',
  'bills.beta': 'Beta',
  'bills.beta_note':
    'Sección en pruebas. Las cifras salen de lo que escribes, de las tablas oficiales y de la norma.',
  'bills.no_js':
    'La revisión necesita JavaScript. Se hace entera en tu dispositivo y lo que escribes no sale de él.',
  'bills.reviewed': 'Revisado el {fecha}',
  'bills.answer.yes': 'Sí',
  'bills.answer.no': 'No',
  'bills.answer.unknown': 'No lo sé',
  'bills.electricity.app_name': 'Revisión de tu factura de la luz',
  'bills.telecom.app_name': 'Revisión de tu permanencia y tu baja del móvil o internet',
  'bills.guide.sources': 'Fuentes',
  'bills.guide.who': 'Quién está detrás',
  'bills.guide.rules': 'Normas',
  'bills.guide.faq': 'Preguntas frecuentes',
  'bills.guide.source_rd88': 'Real Decreto 88/2026',
  'bills.guide.source_law38': 'Ley 38/1992',
  'bills.guide.source_law37': 'Ley 37/1992',
  'bills.guide.source_lgtel': 'Ley 11/2022',
  'bills.guide.source_trlgdcu': 'Ley General para la Defensa de los Consumidores y Usuarios',
  'bills.guide.source_rd899': 'Real Decreto 899/2009',
  'bills.guide.ref.rd88_44': 'Real Decreto 88/2026, art. 44.1',
  'bills.guide.ref.circular3_2020': 'Circular 3/2020 de la CNMC, art. 7',
  'bills.guide.ref.rd216_5_6': 'Real Decreto 216/2014, art. 5.6',
  'bills.guide.ref.rd897_6': 'Real Decreto 897/2017, art. 6',
  'bills.guide.ref.lgtel_dt1': 'Ley 11/2022, disposición transitoria primera',
  'bills.guide.electricity.title': 'Qué dice la norma de tu factura de la luz',
  'bills.guide.electricity.lead':
    'Qué trae una factura de la tarifa 2.0TD, sus periodos, los peajes y cargos, el PVPC, los impuestos con su calendario, el contador, el bono social y la potencia, y qué dice el Real Decreto 88/2026 de los avisos, la baja y la facturación, con la norma de la que sale cada cosa.',
  'bills.guide.bill.title': 'Qué trae una factura 2.0TD',
  'bills.guide.bill.p1':
    'La tarifa de acceso 2.0TD es la de los suministros de hasta 15 kW de potencia contratada en redes de hasta 1 kV, como los de las casas (Circular 3/2020 de la CNMC, art. 6). Su factura cobra la potencia que contratas, por los días del periodo; la energía que usas, en kWh por periodo; la financiación del bono social; el impuesto eléctrico; el alquiler del contador, si lo alquilas, y el IVA, que se calcula sobre todo lo anterior, impuesto eléctrico incluido (Ley 37/1992, art. 78.Dos.4.º).',
  'bills.guide.bill.p2':
    'Dentro de los precios de la potencia y de la energía van los peajes de transporte y distribución, que fija cada año la CNMC, y los cargos del sistema, que fija el Ministerio: son precios regulados, iguales con cualquier comercializadora. La factura tiene que reflejar las variables con las que se calculan (Real Decreto 88/2026, art. 44.1). Si tu factura los desglosa, la revisión los compara con los valores de cada año.',
  'bills.guide.periods.title': 'Los periodos: punta, llano y valle',
  'bills.guide.periods.p1':
    'La energía se cobra en tres periodos. De lunes a viernes laborables, en la Península, Baleares y Canarias, la punta (P1) va de 10 a 14 h y de 18 a 22 h; el llano (P2), de 8 a 10 h, de 14 a 18 h y de 22 a 24 h, y el valle (P3), de 0 a 8 h. Los sábados, los domingos, el 6 de enero y los festivos nacionales de fecha fija que no se pueden sustituir son valle todo el día (Circular 3/2020 de la CNMC, art. 7.3).',
  'bills.guide.periods.p2':
    'La potencia se cobra en dos periodos: punta-llano (P1), que junta la punta y el llano de la energía, y valle (P2) (art. 7.4).',
  'bills.guide.pvpc.title': 'PVPC y mercado libre',
  'bills.guide.pvpc.p1':
    'El PVPC, el precio voluntario para el pequeño consumidor, es el precio regulado de la luz. Solo lo ofrecen las comercializadoras de referencia, y pueden acogerse a él personas y microempresas con 10 kW o menos de potencia contratada en cada periodo (Real Decreto 216/2014, art. 5.3). Se forma con los peajes, los cargos y un término con el coste de la energía de cada hora (art. 7).',
  'bills.guide.pvpc.p2':
    'En la potencia del PVPC, la revisión suma el margen de comercialización de 3,113 €/kW y año de la Orden ETU/1948/2016, un valor de 2016 sin actualizar: si tu factura usa otro, lo señala para revisar, sin ponerle cifra. No recalcula la energía del PVPC hora a hora: para eso hace falta tu consumo de cada hora.',
  'bills.guide.pvpc.p3':
    'En el mercado libre, el precio es el que pactas con tu comercializadora. La revisión no comprueba si te cobran ese precio, porque hace falta tu contrato, ni compara ofertas: la CNMC tiene un comparador oficial.',
  'bills.guide.taxes.title': 'Los impuestos de 2026 y 2027',
  'bills.guide.taxes.p1':
    'El impuesto eléctrico y el IVA son los del día en que la factura es exigible, no los de los días de consumo (Ley 38/1992, art. 95, y Ley 37/1992, arts. 75 y 90.Dos). Por regla general, el impuesto eléctrico es el 5,11269632 %, sin bajar de 1 € por MWh en una casa (Ley 38/1992, art. 99), y el IVA, el 21 % (Ley 37/1992, art. 90).',
  'bills.guide.taxes.p2':
    'Del 22-03-2026 al 31-05-2026, el impuesto eléctrico fue del 0,5 %, con el mismo mínimo, y el IVA del 10 % para los contratos de 10 kW o menos y para quien tiene el bono social como vulnerable severo (Real Decreto-ley 7/2026, arts. 40 y 42, con la aclaración del Real Decreto-ley 10/2026). Las dos rebajas acababan en junio si el IPC de la electricidad de abril no subía más de un 15 % sobre el del año anterior. La Agencia Tributaria confirmó el 19-05-2026 que el impuesto eléctrico volvía al 5,11269632 % desde el 01-06-2026; la condición del IVA es la misma, y la revisión aplica el 21 % desde ese día.',
  'bills.guide.taxes.p3':
    'El Real Decreto-ley 18/2026 previó las mismas rebajas en agosto y en septiembre si el IPC de la electricidad de junio y de julio subía más de un 15 %. La Agencia Tributaria confirmó el 01-09-2026 que no se aplican al impuesto eléctrico; la condición del IVA es la misma, y la revisión aplica el 5,11269632 % y el 21 % en esos meses, como en julio y en octubre.',
  'bills.guide.taxes.p4':
    'El Real Decreto-ley 25/2026 pone el impuesto eléctrico al 0,5 % y el IVA al 10 % para esos mismos contratos en noviembre si el IPC de la electricidad de septiembre sube más de un 15 % sobre el de septiembre de 2025, y en diciembre con el IPC de octubre (arts. 18 a 21). El Congreso lo convalidó el 16-10-2026. El INE publicó el 14-10-2026 que el de septiembre subió un 11,4 %, y el 13-11-2026 que el de octubre subió un 11,1 %: ninguno pasa del 15 %, así que en noviembre y en diciembre la revisión aplica el 5,11269632 % y el 21 %. A 31-12-2026 no hay ninguna rebaja publicada para 2027: la revisión aplica el 5,11269632 % y el 21 %.',
  'bills.guide.meter.title': 'El alquiler del contador',
  'bills.guide.meter.p1':
    'Si alquilas el contador a la distribuidora, su precio regulado es de 0,81 € al mes si es monofásico y de 1,36 € al mes si es trifásico, «hasta que se apruebe el precio definitivo» (Orden IET/1491/2013, disposición transitoria única). En el PVPC, la factura tiene que dar ese precio aparte, con la norma que lo fija (Real Decreto 216/2014, art. 5.6).',
  'bills.guide.meter.p2':
    'La orden da un precio al mes: la revisión lo pasa a los días de tu factura, como precio al mes × 12 / 365 × días, y acepta un céntimo de diferencia. Si el contador es tuyo, no hay alquiler.',
  'bills.guide.social_bonus.title': 'El bono social y su financiación',
  'bills.guide.social_bonus.p1':
    'El bono social es un descuento sobre el PVPC que aplica la comercializadora de referencia (Real Decreto 897/2017, art. 6). Hasta el 31-01-2027 es del 42,5 % para el consumidor vulnerable y del 57,5 % para el vulnerable severo (Real Decreto-ley 7/2026, art. 1, prorrogado por el Real Decreto-ley 49/2026, art. 17); sin esa norma serían el 35 % y el 50 % (art. 6.3). En la energía, el descuento llega hasta un límite de kWh por factura que fija el anexo I según tu unidad familiar; lo que pasa de ese límite se paga a PVPC.',
  'bills.guide.social_bonus.p2':
    'La financiación del bono social es otra línea: un término del PVPC que se cobra en proporción a los días de la factura (Real Decreto 216/2014, art. 8.4) con el valor que fija una orden del Ministerio. En 2026, las órdenes fijan 6,979247 euros por suministro («euros/CUPS») hasta el 25-06-2026 (Orden TED/1524/2025) y 9,011295 euros desde el 26-06-2026 (Orden TED/634/2026). No dicen que sea al año: la revisión lo toma como un importe anual y lo reparte por días, y eso es una interpretación. La Orden TED/634/2026 surte efectos desde el día siguiente a su publicación, el 26-06-2026, y dice que se aplica «desde la liquidación 7 de 2026» del calendario de liquidaciones del sector eléctrico, sin dar una fecha de factura: tomar el 26-06-2026 como corte también es una lectura de la revisión. Sus valores se aplican hasta que haya una orden para 2027, que a 31-12-2026 no está publicada.',
  'bills.guide.power.title': 'La potencia',
  'bills.guide.power.p1':
    'La potencia contratada se paga aunque no se use entera. Si tu factura trae la potencia máxima que usaste en los últimos 12 meses en cada periodo, la revisión te la enseña tal cual, sin decirte qué potencia contratar.',
  'bills.guide.power.p2':
    'La potencia contratada se puede cambiar si han pasado al menos doce meses desde el último cambio, y una bajada de potencia no tiene más coste que el regulado en el Real Decreto 1048/2013 (Real Decreto 88/2026, art. 38.1 y 38.2).',
  'bills.guide.changes.title': 'El aviso de un mes y tu derecho a irte',
  'bills.guide.changes.p1':
    'Con efectos desde el 12-06-2026, el Real Decreto 88/2026 reconoce a quien consume luz el derecho a (art. 6.1.m):',
  'bills.guide.changes.p2':
    'Las revisiones de precio que prevé tu contrato se notifican también con al menos un mes de antelación a su aplicación (art. 6.1.n). La revisión no comprueba si te avisaron: no ve el aviso.',
  'bills.guide.changes.p3':
    'Una persona con la tarifa 2.0TD puede dejar su contrato en cualquier momento sin penalización, salvo en un contrato a precio fijo antes de su primera prórroga anual. En ese caso, la penalización no puede pasar del 5 % de la energía estimada pendiente de suministro, y la pérdida la tiene que probar la comercializadora (art. 28.3). Con el PVPC, el contrato se puede resolver antes de que acabe sin coste alguno (Real Decreto 216/2014, art. 5.8).',
  'bills.guide.billing.title': 'Facturación mensual y lo cobrado de más',
  'bills.guide.billing.p1':
    'Con efectos desde el 12-06-2026, la lectura es mensual, y también la facturación de peajes y cargos; solo puede ser bimestral si no hay equipos con lectura remota por causas que no son de la distribuidora (Real Decreto 88/2026, arts. 43.1 y 44.1). En el mercado libre se pueden pactar otras condiciones, pero la factura con el consumo real tiene que llegar al menos una vez al año (art. 45.1).',
  'bills.guide.billing.p2':
    'Si la comercializadora factura de más, de la energía o del acceso a las redes, tiene que devolverlo entero en la primera factura siguiente, sin fraccionarlo, con el interés legal del dinero más 150 puntos básicos. Si factura de menos, puede repartir la diferencia en tantas facturas mensuales como meses pasaron desde el error, sin pasar de un año (art. 45.2).',
  'bills.guide.unchecked.title': 'Lo que la revisión no mira',
  'bills.guide.telecom.title': 'Qué dice la norma de tu permanencia y tu baja',
  'bills.guide.telecom.lead':
    'Cuánto puede durar un contrato de móvil o internet, cuánto te pueden cobrar si te vas antes, cuándo puedes irte sin pagar la permanencia porque cambian las condiciones y en cuántos días tiene que surtir efecto la baja, con la norma de la que sale cada cosa.',
  'bills.guide.commitment.title': 'La permanencia y su penalización',
  'bills.guide.commitment.p1':
    'Un contrato de un consumidor con su operador de móvil o internet no puede durar más de veinticuatro meses (Ley 11/2022, art. 67.7, en vigor desde el 30-06-2022). Cumplido ese plazo, se prorroga solo; tras la prórroga, puedes rescindirlo en cualquier momento con un preaviso de un mes como mucho, sin más coste que el servicio que recibes durante el preaviso.',
  'bills.guide.commitment.p2':
    'Si te vas antes de que acabe la permanencia, la penalización tiene que ser proporcional a los días que faltaban. Lo dice el texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios, con efectos desde el 01-01-2022:',
  'bills.guide.commitment.p3':
    'Por ejemplo, con 180 € de penalización pactada, 549 días de permanencia y 184 días por cumplir al irte, la parte proporcional es 180 × 184 / 549 = 60,33 €. La revisión hace esa cuenta con tus fechas.',
  'bills.guide.change.title': 'Si el operador cambia las condiciones',
  'bills.guide.change.p1':
    'El operador tiene que comunicarte cualquier cambio de las condiciones con al menos un mes de antelación, de forma clara y comprensible y en un soporte duradero, y decirte que puedes rescindir el contrato sin ningún coste adicional si no aceptas las nuevas. Puedes hacerlo en el mes siguiente a la comunicación. No vale para los cambios que solo te benefician, los estrictamente administrativos sin efectos negativos ni los que impone una norma (Ley 11/2022, art. 67.8).',
  'bills.guide.change.p2':
    'Si te vas así antes de que acabe la permanencia, no pagas ninguna compensación salvo por el terminal subvencionado que te quedes: como mucho, su valor prorrateado o lo que quedaba de cuota hasta el final del contrato, si es menos (art. 67.10). Si la subida sale de una cláusula del contrato que la ata a un índice de precios, la revisión la muestra como información, sin cifra.',
  'bills.guide.exit.title': 'La baja en dos días hábiles',
  'bills.guide.exit.p1':
    'Puedes darte de baja cuando quieras, avisando al operador con al menos dos días hábiles de antelación al día en que quieres que surta efecto. Y sobre lo que se cobre después, la norma dice (Real Decreto 899/2009, art. 7):',
  'bills.guide.exit.p2':
    'Ese real decreto sigue vigente en lo que no se oponga a la Ley 11/2022, hasta que se apruebe su desarrollo (disposición transitoria primera). La norma no dice qué días son hábiles: la revisión no cuenta sábados, domingos ni festivos nacionales, que da el día más tardío; lo que te cobren del día siguiente lo señala para revisar, sin sumarlo, porque un festivo de tu comunidad podría moverlo, y lo de después sí lo cuenta.',
  'bills.guide.exit.p3':
    'Puedes poner fin al contrato en la misma forma en que lo celebraste (texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios, art. 62.3), y el procedimiento de baja tiene que dejarte constancia del contenido de tu solicitud (Real Decreto 899/2009, art. 7).',
  'bills.guide.channels.title': 'Dónde informarte gratis',
  'bills.faq.electricity.meter': '¿Cuánto cuesta el alquiler del contador?',
  'bills.faq.electricity.meter_answer':
    'Si alquilas el contador a la distribuidora, su precio regulado es de 0,81 € al mes si es monofásico y de 1,36 € al mes si es trifásico (Orden IET/1491/2013, disposición transitoria única). Si el contador es tuyo, no hay alquiler. La revisión pasa ese precio a los días de tu factura, como precio al mes × 12 / 365 × días, y acepta un céntimo de diferencia.',
  'bills.faq.electricity.vat': '¿Qué IVA lleva mi factura?',
  'bills.faq.electricity.vat_answer':
    'El 21 % (Ley 37/1992, art. 90), y es el del día en que la factura es exigible, no el de los días de consumo (arts. 75 y 90.Dos). Del 22-03-2026 al 31-05-2026 fue del 10 % para los contratos de 10 kW o menos y para quien tiene el bono social como vulnerable severo (Real Decreto-ley 7/2026, art. 42, con la aclaración del Real Decreto-ley 10/2026). En noviembre y diciembre de 2026 sigue en el 21 %: el IPC de la electricidad de septiembre subió un 11,4 % y el de octubre un 11,1 %, por debajo del 15 % que pide el Real Decreto-ley 25/2026 (arts. 18 y 19). A 31-12-2026 no hay ninguna rebaja publicada para 2027.',
  'bills.faq.electricity.pvpc': '¿Qué es el PVPC?',
  'bills.faq.electricity.pvpc_answer':
    'El precio voluntario para el pequeño consumidor: el precio regulado de la luz, que solo ofrecen las comercializadoras de referencia. Pueden acogerse a él personas y microempresas con 10 kW o menos de potencia contratada en cada periodo (Real Decreto 216/2014, art. 5.3). Su energía tiene un precio distinto cada hora. La revisión comprueba su término de potencia con los peajes, los cargos y el margen fijo, pero no recalcula la energía hora a hora: para eso hace falta tu consumo de cada hora.',
  'bills.faq.electricity.social_bonus': '¿Cuánto descuenta el bono social?',
  'bills.faq.electricity.social_bonus_answer':
    'Hasta el 31-01-2027, el 42,5 % al consumidor vulnerable y el 57,5 % al vulnerable severo (Real Decreto-ley 7/2026, art. 1, prorrogado por el Real Decreto-ley 49/2026, art. 17); sin esa norma serían el 35 % y el 50 % (Real Decreto 897/2017, art. 6.3). Es un descuento sobre el PVPC que aplica la comercializadora de referencia, y en la energía llega hasta un límite de kWh que depende de tu unidad familiar: lo que pasa de ahí se paga a PVPC. La financiación del bono social que trae la factura es otra cosa: un término del PVPC con el valor que fija una orden del Ministerio.',
  'bills.faq.electricity.leave': '¿Me pueden cobrar por irme?',
  'bills.faq.electricity.leave_answer':
    'Una persona con la tarifa 2.0TD puede dejar su contrato de luz en cualquier momento sin penalización, salvo en un contrato a precio fijo antes de su primera prórroga anual. En ese caso, la penalización no puede pasar del 5 % de la energía estimada pendiente de suministro, y la pérdida la tiene que probar la comercializadora (Real Decreto 88/2026, art. 28.3, con efectos desde el 12-06-2026); la revisión no calcula ese 5 %. Con el PVPC, el contrato se puede resolver sin coste alguno (Real Decreto 216/2014, art. 5.8). Y si tu comercializadora quiere cambiar las condiciones, tiene que avisarte con al menos un mes de antelación e informarte de tu derecho a rescindir el contrato sin coste alguno (Real Decreto 88/2026, art. 6.1.m).',
  'bills.faq.electricity.documents': '¿Qué pasa con mis documentos?',
  'bills.faq.electricity.documents_answer':
    'Si subes tus facturas, se envían cifradas a un servidor de Amazon Web Services en España, que se las pasa a un modelo de IA (Claude, de Anthropic, a través de Amazon Bedrock) dentro de la Unión Europea. Una factura de la luz lleva tu nombre, tu dirección, el código de tu suministro (CUPS) y parte de tu número de cuenta: el modelo tiene orden de no copiar nombres, DNI, direcciones, teléfonos, correos ni cuentas, y de la dirección solo copia el código postal. Del CUPS, el servidor solo devuelve una huella, un código que sirve para reconocer una misma factura subida dos veces; el CUPS no sale del servidor. No se guarda nada, y tu año vive solo en esa pestaña: desaparece al cerrarla. Si prefieres no subir nada, puedes escribir los datos y nada sale de tu dispositivo.',
  'bills.faq.electricity.pass': '¿Qué incluye el pase de 4,99 €?',
  'bills.faq.electricity.pass_answer':
    'El pase vale para cualquier revisión de la web durante 7 días, solo en el navegador con el que pagas. Aquí se ofrece si lo que tus facturas cobran por encima de la norma suma 4,99 € o más, o si una diferencia se repite de una factura a otra. Con él revisas tu año entero: descargas el informe en PDF con cada factura, cada línea, su cuenta y su norma, y, si alguna línea pasa de la norma, la carta que pide la factura rectificativa. En otro dispositivo, en una ventana privada o si borras los datos de navegación, el pase se pierde.',
  'bills.faq.telecom.commitment': '¿Cuánto me pueden cobrar por la permanencia?',
  'bills.faq.telecom.commitment_answer':
    'Como mucho, la parte de la penalización pactada que corresponde a los días que faltaban: la penalización tiene que ser proporcional a los días no efectivos de la permanencia (texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios, art. 62.5, con efectos desde el 01-01-2022). Por ejemplo, con 180 € pactados, 549 días de permanencia y 184 días por cumplir, 180 × 184 / 549 = 60,33 €. El contrato de un consumidor no puede durar más de veinticuatro meses (Ley 11/2022, art. 67.7). Y si te vas en el mes siguiente a que el operador te comunique un cambio de condiciones, no pagas penalización: solo, si te lo quedas, el terminal subvencionado, como mucho por su valor prorrateado (art. 67.8 y 67.10).',
  'bills.faq.telecom.leave': '¿Me pueden cobrar por irme?',
  'bills.faq.telecom.leave_answer':
    'Con permanencia, como mucho su parte proporcional a los días que faltaban (texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios, art. 62.5). Si te vas en el mes siguiente a que el operador te comunique un cambio de condiciones, ninguna compensación salvo por el terminal subvencionado que te quedes (Ley 11/2022, art. 67.8 y 67.10). Tras la prórroga de un contrato que ya cumplió su plazo, puedes irte con un preaviso de un mes como mucho, sin más coste que el servicio de ese tiempo (art. 67.7). Y lo que se devengue después del plazo de dos días hábiles en que debía surtir efecto la baja, por una causa que no es tuya, el operador no lo puede facturar ni cobrar (Real Decreto 899/2009, art. 7).',
  'bills.faq.telecom.documents': '¿Qué pasa con mis documentos?',
  'bills.faq.telecom.documents_answer':
    'Si subes tu contrato y tus facturas, se envían cifradas a un servidor de Amazon Web Services en España, que se los pasa a un modelo de IA (Claude, de Anthropic, a través de Amazon Bedrock) dentro de la Unión Europea. Llevan tu nombre, tu DNI, tu dirección, tus números de teléfono y tu cuenta: el modelo tiene orden de no copiar nada de eso, ni los números a los que llamas, el número de cliente o de contrato ni el IMEI; sí copia el nombre del operador. No se guarda nada. Si prefieres no subir nada, puedes escribir los datos y nada sale de tu dispositivo.',
  'bills.faq.telecom.pass': '¿Qué incluye el pase de 4,99 €?',
  'bills.faq.telecom.pass_answer':
    'El pase vale para cualquier revisión de la web durante 7 días, solo en el navegador con el que pagas. Aquí se ofrece si lo que te cobran por encima de la norma suma 4,99 € o más. Te deja descargar el informe en PDF de tu baja y, si la penalización pasa de lo que permite la norma, la carta que pide revisarla. La carta que comunica tu baja sin penalización tras un cambio de condiciones es gratis. En otro dispositivo, en una ventana privada o si borras los datos de navegación, el pase se pierde.',

  'bills.electricity.crumb': 'Luz',
  'bills.electricity.title': 'Revisa tu factura de la luz línea por línea',
  'bills.electricity.description':
    'Días, potencia, energía, peajes y cargos, impuestos de la fecha, contador, bono social y cargos que tu tarifa no admite, frente a tus precios y a la norma.',
  'bills.electricity.h1': 'Tu factura de la luz, línea por línea',
  'bills.electricity.lead':
    'Con los datos de tu factura: si sus cuentas cuadran con tus propios precios y con lo que fija la norma en días, potencia, energía, peajes y cargos, impuestos de la fecha, contador, bono social y cargos que tu tarifa no admite. Para hogares con tarifa 2.0TD en la Península y Baleares, y facturas emitidas desde el 12-06-2026.',
  'bills.electricity.form_aria': 'Revisión de tu factura de la luz',
  'bills.electricity.tab.suministro': 'Factura',
  'bills.electricity.tab.potencia': 'Consumo',
  'bills.electricity.tab.peajes': 'Cargos',
  'bills.electricity.tab.ajustes': 'Total',
  'bills.electricity.tab.resultado': 'Resultado',
  'bills.electricity.question.suministro': 'Tu suministro',
  'bills.electricity.question.autoconsumo': 'Autoconsumo',
  'bills.electricity.question.potencia-contratada': 'Potencia contratada',
  'bills.electricity.question.fechas': 'Fechas de la factura',
  'bills.electricity.question.lecturas': 'Periodo de consumo',
  'bills.electricity.question.mercado': 'Tu tarifa',
  'bills.electricity.question.titular': 'A nombre de quién está el contrato',
  'bills.electricity.question.potencia': 'Término de potencia',
  'bills.electricity.question.potencia-punta': 'Potencia en punta (P1)',
  'bills.electricity.question.potencia-valle': 'Potencia en valle (P2)',
  'bills.electricity.question.potencia-maxima': 'Potencia máxima que usaste',
  'bills.electricity.question.energia': 'Cómo cobra la energía',
  'bills.electricity.question.energia-punta': 'Energía en punta (P1)',
  'bills.electricity.question.energia-llano': 'Energía en llano (P2)',
  'bills.electricity.question.energia-valle': 'Energía en valle (P3)',
  'bills.electricity.question.peajes': 'Peajes y cargos',
  'bills.electricity.question.financiacion': 'Financiación del bono social',
  'bills.electricity.question.bono-social': 'Bono social',
  'bills.electricity.question.bono-social-consumo': 'Consumo con descuento',
  'bills.electricity.question.contador': 'Alquiler del contador',
  'bills.electricity.question.contador-tipo': 'Tu contador',
  'bills.electricity.question.servicios': 'Otros servicios',
  'bills.electricity.question.servicio-1': 'Primer servicio',
  'bills.electricity.question.servicio-2': 'Segundo servicio',
  'bills.electricity.question.exceso': 'Exceso de potencia',
  'bills.electricity.question.penalizacion': 'Penalización por baja',
  'bills.electricity.question.penalizacion-contrato': 'Tu contrato',
  'bills.electricity.question.ajustes': 'Descuentos y regularizaciones',
  'bills.electricity.question.impuesto-electrico': 'Impuesto eléctrico',
  'bills.electricity.question.iva': 'IVA',
  'bills.electricity.question.total': 'Total',
  'bills.electricity.postcode': 'Código postal del suministro',
  'bills.electricity.postcode_hint': 'El de la dirección de suministro que trae tu factura.',
  'bills.electricity.access_tariff': 'Tarifa de acceso',
  'bills.electricity.access_tariff_hint':
    'Viene en tu factura junto a la potencia: «2.0TD» en casi todas las casas.',
  'bills.electricity.access_tariff.2.0TD': '2.0TD',
  'bills.electricity.access_tariff.other': 'Otra',
  'bills.electricity.self_consumption': '¿Tienes placas solares en el suministro?',
  'bills.electricity.self_consumption.none': 'No',
  'bills.electricity.self_consumption.without_surplus': 'Sí, sin verter excedentes a la red',
  'bills.electricity.self_consumption.with_surplus':
    'Sí, con excedentes que se compensan o se venden',
  'bills.electricity.contracted_help': 'En kW, como la trae tu factura.',
  'bills.electricity.power_p1': 'Punta (P1), kW',
  'bills.electricity.power_p2': 'Valle (P2), kW',
  'bills.electricity.issued_on': 'Fecha de emisión',
  'bills.electricity.due_on': 'Fecha de cargo o límite de pago',
  'bills.electricity.due_on_hint':
    'El día en que te la cobran o el último para pagarla: fija los impuestos que se aplican.',
  'bills.electricity.reading_from': 'Lectura anterior',
  'bills.electricity.reading_to': 'Lectura actual',
  'bills.electricity.billed_days': 'Días que dice tu factura',
  'bills.electricity.billed_days_hint': 'Si no los dice, déjalo vacío.',
  'bills.electricity.market': 'Tipo de contrato',
  'bills.electricity.market_hint':
    'El PVPC es la tarifa regulada; en el mercado libre el precio lo fija cada comercializadora.',
  'bills.electricity.market.pvpc': 'PVPC',
  'bills.electricity.market.free': 'Mercado libre',
  'bills.electricity.retailer': '¿Tu comercializadora es de referencia?',
  'bills.electricity.retailer_hint':
    'Las que dan el PVPC y el bono social; tu factura dice si la tuya lo es.',
  'bills.electricity.retailer.reference': 'Sí',
  'bills.electricity.retailer.other': 'No',
  'bills.electricity.retailer.unknown': 'No lo sé',
  'bills.electricity.holder': 'Titular del contrato',
  'bills.electricity.holder.person': 'Una persona',
  'bills.electricity.holder.microenterprise': 'Una microempresa',
  'bills.electricity.holder.other': 'Otra empresa',
  'bills.electricity.holder.unknown': 'No lo sé',
  'bills.electricity.power_unit': '¿En qué unidad da tu factura el precio de la potencia?',
  'bills.electricity.power_unit_hint': 'Viene junto al precio de cada periodo.',
  'bills.electricity.power_unit.per_kw_day': '€/kW y día',
  'bills.electricity.power_unit.per_kw_year': '€/kW y año',
  'bills.electricity.price_change': '¿Cambió algún precio dentro del periodo?',
  'bills.electricity.price_change_hint':
    'Si tu factura parte una línea en dos tramos con precios distintos.',
  'bills.electricity.power_price': 'Precio',
  'bills.electricity.line_amount': 'Importe',
  'bills.electricity.max_used_help':
    'Tu factura trae la potencia máxima que usaste en los últimos 12 meses. Si no la encuentras, déjalo vacío.',
  'bills.electricity.max_used_p1': 'Punta (P1), kW',
  'bills.electricity.max_used_p2': 'Valle (P2), kW',
  'bills.electricity.kwh': 'Consumo, kWh',
  'bills.electricity.energy_pricing': '¿Tu factura separa la energía por periodos?',
  'bills.electricity.energy_pricing_hint':
    'Casi siempre trae tres líneas, punta, llano y valle. Algunas tarifas del mercado libre cobran toda la energía a un solo precio, en una sola línea.',
  'bills.electricity.energy_pricing.periods': 'Sí, por periodos',
  'bills.electricity.energy_pricing.single': 'No, un solo precio',
  'bills.electricity.energy_price': 'Precio, €/kWh',
  'bills.electricity.tolls_shown': '¿Tu factura los desglosa?',
  'bills.electricity.tolls_shown_hint':
    'Suelen ir dentro de la potencia y la energía, con su propio importe.',
  'bills.electricity.tolls_power': 'De potencia',
  'bills.electricity.tolls_energy': 'De energía',
  'bills.electricity.funding_shown': '¿Aparece en tu factura?',
  'bills.electricity.funding_shown_hint': 'Una línea pequeña, de céntimos al mes.',
  'bills.electricity.has_bonus': '¿Tienes descuento por bono social?',
  'bills.electricity.bonus_category': 'Categoría',
  'bills.electricity.bonus_category.vulnerable': 'Vulnerable',
  'bills.electricity.bonus_category.severe': 'Vulnerable severo',
  'bills.electricity.bonus_category.unknown': 'No lo sé',
  'bills.electricity.bonus_amount': 'Descuento que trae tu factura',
  'bills.electricity.bonus_kwh_so_far': 'kWh con descuento en tus facturas anteriores de este año',
  'bills.electricity.bonus_kwh_so_far_hint':
    'Sin este dato no se comprueba el tope; si no lo tienes, déjalo vacío.',
  'bills.electricity.bonus_discounted_kwh': 'kWh con descuento en esta factura',
  'bills.electricity.optional_hint': 'Si tu factura no lo trae, déjalo vacío.',
  'bills.electricity.meter_charged': '¿Te cobran alquiler del contador?',
  'bills.electricity.meter_phase': 'Tipo de contador',
  'bills.electricity.meter_phase_hint': 'Las casas suelen tener uno monofásico.',
  'bills.electricity.meter_phase.single': 'Monofásico',
  'bills.electricity.meter_phase.three': 'Trifásico',
  'bills.electricity.meter_phase.unknown': 'No lo sé',
  'bills.electricity.meter_owned': '¿El contador es tuyo?',
  'bills.electricity.services_help':
    'Mantenimiento, seguros o packs que la factura cobra aparte de la luz.',
  'bills.electricity.service_count': '¿Cuántos cobra?',
  'bills.electricity.service_count.0': 'Ninguno',
  'bills.electricity.service_count.1': 'Uno',
  'bills.electricity.service_count.2': 'Dos',
  'bills.electricity.service_label': 'Qué es',
  'bills.electricity.service_label_choose': 'Elige uno',
  'bills.electricity.service_requested': '¿Lo pediste?',
  'bills.electricity.has_excess': '¿Te cobran exceso de potencia?',
  'bills.electricity.has_excess_hint': 'Una línea aparte por pasar de la potencia contratada.',
  'bills.electricity.maximeter': '¿Tu contador tiene maxímetro?',
  'bills.electricity.has_penalty': '¿Te cobran una penalización por dejar el contrato?',
  'bills.electricity.price_type': 'Precio del contrato',
  'bills.electricity.price_type.fixed': 'Fijo',
  'bills.electricity.price_type.variable': 'Variable',
  'bills.electricity.price_type.indexed': 'Indexado',
  'bills.electricity.price_type.unknown': 'No lo sé',
  'bills.electricity.first_renewal': '¿El contrato ya se había prorrogado alguna vez?',
  'bills.electricity.first_renewal_hint': 'Los contratos suelen durar un año y renovarse solos.',
  'bills.electricity.discount': 'Descuentos',
  'bills.electricity.regularization': '¿Regulariza facturas anteriores?',
  'bills.electricity.regularization.none': 'No',
  'bills.electricity.regularization.charged': 'Sí, cobra',
  'bills.electricity.regularization.returned': 'Sí, devuelve',
  'bills.electricity.regularization_amount': 'Importe de la regularización',
  'bills.electricity.tax_amount': 'Importe',
  'bills.electricity.tax_percent': 'Tipo, %',
  'bills.electricity.vat_amount': 'Importe',
  'bills.electricity.vat_percent': 'Tipo, %',
  'bills.electricity.total': 'Total de la factura',

  'bills.telecom.crumb': 'Permanencia',
  'bills.telecom.title': 'Permanencia del móvil o internet: penalización y baja',
  'bills.telecom.description':
    'La penalización que permite la ley si te vas antes de tiempo, la baja tras un cambio de condiciones y lo que te cobran después de pedir la baja.',
  'bills.telecom.h1': 'Tu permanencia y tu baja del móvil o internet',
  'bills.telecom.lead':
    'Con las fechas y los importes de tu contrato: la penalización que permite la ley si te vas antes de tiempo, si un cambio de condiciones te deja irte sin penalización y si te cobran días de después de la baja.',
  'bills.renewal.form_aria': 'Revisión de tu carta de renovación de la luz',
  'bills.renewal.question.fechas': 'Las fechas de la carta',
  'bills.renewal.question.potencia': 'Tu potencia',
  'bills.renewal.question.potencia-actual': 'Precio actual de la potencia',
  'bills.renewal.question.potencia-nueva': 'Precio nuevo de la potencia',
  'bills.renewal.question.energia': 'Precios de la energía',
  'bills.renewal.question.energia-actual': 'Precio actual de la energía',
  'bills.renewal.question.energia-nueva': 'Precio nuevo de la energía',
  'bills.renewal.question.consumo': 'Consumo anual',
  'bills.renewal.question.carta': 'Coste que dice la carta',
  'bills.renewal.question.envio': 'Cómo te llegó la carta',
  'bills.renewal.letter_date': 'Fecha de la carta',
  'bills.renewal.letter_date_hint': 'La que lleva escrita la carta o el aviso.',
  'bills.renewal.renewal_date': 'Fecha en que se renueva',
  'bills.renewal.renewal_date_hint': 'El día desde el que valen los precios nuevos.',
  'bills.renewal.power_kw_p1': 'Potencia contratada en P1 (kW)',
  'bills.renewal.power_kw_p2': 'Potencia contratada en P2 (kW)',
  'bills.renewal.power_unit': '¿En qué unidad da la carta el precio de la potencia?',
  'bills.renewal.power_unit_hint': 'Viene junto al precio.',
  'bills.renewal.power_unit.per_kw_day': '€/kW y día',
  'bills.renewal.power_unit.per_kw_year': '€/kW y año',
  'bills.renewal.price_hint': 'Tal como sale en la carta, con todos los decimales.',
  'bills.renewal.current_power_p1': 'Precio actual de la potencia P1',
  'bills.renewal.current_power_p2': 'Precio actual de la potencia P2',
  'bills.renewal.next_power_p1': 'Precio nuevo de la potencia P1',
  'bills.renewal.next_power_p2': 'Precio nuevo de la potencia P2',
  'bills.renewal.current_energy_pricing': '¿Cuántos precios actuales?',
  'bills.renewal.next_energy_pricing': '¿Cuántos precios nuevos?',
  'bills.renewal.energy_pricing.single': 'Uno solo, para todas las horas',
  'bills.renewal.energy_pricing.periods': 'Uno por periodo (P1, P2 y P3)',
  'bills.renewal.current_energy': 'Precio actual de la energía (€/kWh)',
  'bills.renewal.next_energy': 'Precio nuevo de la energía (€/kWh)',
  'bills.renewal.current_energy_p1': 'Precio actual de la energía P1 (€/kWh)',
  'bills.renewal.current_energy_p2': 'Precio actual de la energía P2 (€/kWh)',
  'bills.renewal.current_energy_p3': 'Precio actual de la energía P3 (€/kWh)',
  'bills.renewal.next_energy_p1': 'Precio nuevo de la energía P1 (€/kWh)',
  'bills.renewal.next_energy_p2': 'Precio nuevo de la energía P2 (€/kWh)',
  'bills.renewal.next_energy_p3': 'Precio nuevo de la energía P3 (€/kWh)',
  'bills.renewal.annual_kwh': 'Consumo anual que usa la carta (kWh)',
  'bills.renewal.annual_kwh_hint':
    'Si la carta no lo dice, déjalo vacío: no se recalculará su coste.',
  'bills.renewal.declared_without_tax': 'Coste anual con los precios nuevos, sin impuestos (€)',
  'bills.renewal.declared_with_tax': 'Coste anual con los precios nuevos, con impuestos (€)',
  'bills.renewal.declared_hint': 'Opcional. Se compara con nuestro recálculo.',
  'bills.renewal.separate_from_bill': '¿Te llegó la carta aparte de la factura?',
  'bills.renewal.separate_from_bill_hint':
    'Por correo o email propio, no dentro de una factura ni junto a ella.',
  'bills.renewal.app_name': 'Revisión de la carta de renovación de tu contrato de luz',
  'bills.renewal.crumb': 'Renovación',
  'bills.renewal.title': 'Revisa la carta de renovación de tu contrato de luz',
  'bills.renewal.description':
    'Recalcula lo que cambia con los precios nuevos de tu carta de renovación de la luz, qué parte es regulada, cómo queda frente al PVPC, los impuestos de la fecha, el preaviso y la salida del contrato.',
  'bills.renewal.h1': 'La carta de renovación de tu luz, con sus cuentas',
  'bills.renewal.lead':
    'Con los precios de tu carta: cuánto cambia el coste de un año sin impuestos, qué parte de los precios es regulada, cómo queda frente al PVPC, los impuestos de la fecha, si el preaviso cumple y qué dice la norma de salir del contrato. Para hogares con tarifa 2.0TD, hasta 15 kW.',
  'bills.renewal.tab.fechas': 'Fechas',
  'bills.renewal.tab.potencia': 'Precios',
  'bills.renewal.tab.consumo': 'Consumo',
  'bills.renewal.tab.resultado': 'Resultado',
  'bills.renewal.documents.start_help':
    'Puedes subir la carta de renovación para rellenar los datos con lo que se lea en ella, o escribirlos tú. Antes de revisar nada, confirmas cada dato.',
  'bills.renewal.documents.upload': 'Sube la carta de renovación',
  'bills.renewal.documents.files_hint':
    'Todas las páginas de la carta o del aviso de cambio de precios de tu contrato de luz. Hasta 25 fotos o páginas de PDF en total. Las fotos y las páginas de los PDF se convierten en imágenes en tu dispositivo antes de enviarse.',
  'bills.guide.renewal.title': 'Qué comprueba la revisión de tu carta de renovación',
  'bills.guide.renewal.lead':
    'Cómo se recalcula el coste con los precios de la carta, qué parte de los precios es regulada, el PVPC como dato de comparación, los impuestos de la fecha de la renovación, el preaviso y la salida del contrato, con la norma de la que sale cada cosa.',
  'bills.guide.renewal_checks.title': 'Las cuentas de la carta',
  'bills.guide.renewal_checks.p1':
    'La revisión recalcula un año de luz sin impuestos dos veces, con los precios actuales y con los nuevos de la carta, con la misma potencia y el mismo consumo anual, y enseña la diferencia en euros y en tanto por ciento. Si la carta declara su propio coste, lo compara con el recálculo y dice si coinciden.',
  'bills.guide.renewal_checks.p2':
    'Si la carta no da el consumo anual, o da los precios de la energía por periodos sin el consumo de cada uno, el coste no se puede recalcular y la revisión lo dice en vez de suponerlo. El resto de comprobaciones sigue en pie.',
  'bills.guide.renewal_regulated.title': 'Qué parte de los precios es regulada',
  'bills.guide.renewal_regulated.p1':
    'Dentro de los precios de la potencia y de la energía van los peajes de transporte y distribución, que fija la CNMC, y los cargos del sistema, que fija el Ministerio. Son iguales con cualquier comercializadora; lo que queda hasta el precio de la carta lo pone la comercializadora.',
  'bills.guide.renewal_regulated.p2':
    'La revisión separa, para cada término, lo regulado en la fecha de la renovación de lo que pone la comercializadora, con el precio actual y el nuevo. Así se ve si una subida viene de los peajes y cargos o del margen de la comercializadora.',
  'bills.guide.renewal_pvpc.title': 'El PVPC, como dato',
  'bills.guide.renewal_pvpc.p1':
    'La revisión calcula lo que habría costado en PVPC los últimos 12 meses publicados, con tu consumo y tu potencia, sin impuestos, y lo pone al lado de los precios nuevos. Es la media simple de todas las horas del rango, sin el perfil de consumo de REE, así que es una referencia y no una predicción.',
  'bills.guide.renewal_pvpc.p2':
    'El margen de comercialización del PVPC que usa el cálculo puede estar desfasado, y la revisión lo avisa. El PVPC es un dato para comparar: la revisión no recomienda ninguna tarifa ni ninguna comercializadora.',
  'bills.guide.renewal_taxes.title': 'Los impuestos de la fecha',
  'bills.guide.renewal_taxes.p1':
    'El coste con impuestos se calcula con el impuesto eléctrico y el IVA que rijan en la fecha de la renovación. Cuando esa fecha cae en un periodo cuyas normas aún no están decididas la revisión no elige: enseña cada resultado posible y lo que tendría que pasar para que valga.',
  'bills.guide.renewal_notice.title': 'El preaviso de un mes',
  'bills.guide.renewal_notice.p1':
    'Con efectos desde el 12-06-2026, el Real Decreto 88/2026 reconoce a quien consume luz el derecho a (art. 6.1.m):',
  'bills.guide.renewal_notice.p2':
    'La revisión cuenta los días entre la fecha de la carta y la de la renovación, y mira si la carta llegó aparte de la factura. Una carta fechada antes del 12-06-2026 no se comprueba con esta regla, que rige desde ese día. El contenido que debe llevar el aviso lo fijará una orden ministerial que aún no hemos localizado, y no se comprueba.',
  'bills.guide.renewal_exit.title': 'Salir del contrato',
  'bills.guide.renewal_exit.p1':
    'Con efectos desde el 12-06-2026, el Real Decreto 88/2026 reconoce a quien consume luz el derecho a rescindir el contrato sin coste alguno cuando recibe el aviso de un cambio de condiciones (art. 6.1.m), y pide que el contrato recoja (art. 30.1.j):',
  'bills.guide.renewal_exit.p2':
    'Cuando una carta fechada desde el 12-06-2026 cambia algún precio, la revisión dice que salir del contrato no lleva coste ni penalización según esos artículos. Si la carta no cambia ningún precio, no valora la salida, y una carta anterior al 12-06-2026 no se comprueba. El plazo que la propia carta fije para oponerse a la renovación, como «15 días», tampoco se comprueba.',
  'bills.guide.renewal.unchecked.gas':
    'El gas: aunque la carta también lo trate, solo se revisa la parte de la luz.',
  'bills.guide.renewal.unchecked.scope':
    'Los suministros de más de 15 kW y los de empresas: la revisión es para hogares con tarifa 2.0TD.',
  'bills.faq.renewal.notice': '¿Con cuánta antelación me tienen que avisar de la renovación?',
  'bills.faq.renewal.notice_answer':
    'Si la comercializadora quiere cambiar las condiciones del contrato, tiene que avisar por escrito y de manera separada a su factura, con al menos un mes de antelación, e informar del derecho a rescindir el contrato sin coste alguno (Real Decreto 88/2026, art. 6.1.m, con efectos desde el 12-06-2026). La revisión cuenta los días entre la carta y la renovación; el contenido que debe llevar el aviso lo fijará una orden ministerial que aún no hemos localizado.',
  'bills.faq.renewal.exit': '¿Me pueden cobrar por irme tras la carta?',
  'bills.faq.renewal.exit_answer':
    'Desde el 12-06-2026, quien recibe el aviso de un cambio en las condiciones del contrato de luz tiene derecho a rescindirlo sin coste alguno (Real Decreto 88/2026, art. 6.1.m), y el contrato tiene que prever la rescisión sin penalización si se modifican sus cláusulas (art. 30.1.j). Por eso, si la carta cambia los precios, la revisión dice que salir no lleva penalización. El plazo que la carta fije para oponerse a la renovación, como «15 días», no lo comprueba la revisión.',
  'bills.faq.renewal.regulated': '¿Qué parte del precio es regulada?',
  'bills.faq.renewal.regulated_answer':
    'Los peajes de transporte y distribución, que fija la CNMC, y los cargos del sistema, que fija el Ministerio, van dentro del precio de la potencia y de la energía y son iguales con cualquier comercializadora. La revisión los separa, en la fecha de la renovación, de lo que pone la comercializadora.',
  'bills.faq.renewal.pvpc': '¿Por qué aparece el PVPC?',
  'bills.faq.renewal.pvpc_answer':
    'Porque es el precio regulado de referencia, publicado hora a hora. La revisión calcula lo que habría costado los últimos 12 meses publicados con tu consumo y tu potencia, como media simple de las horas, y lo pone junto a los precios nuevos de la carta. Es un dato para comparar, no una recomendación.',
  'bills.faq.renewal.documents': '¿Qué pasa con mi carta?',
  'bills.faq.renewal.documents_answer':
    'Si subes la carta, se envía cifrada a un servidor de Amazon Web Services en España, que se la pasa a un modelo de IA (Claude, de Anthropic, a través de Amazon Bedrock) dentro de la Unión Europea. El modelo tiene orden de no copiar nombres, DNI, direcciones, teléfonos, correos ni cuentas. No se guarda nada. Esta revisión es gratis y no pide ningún pase. Si prefieres no subir nada, puedes escribir los datos y nada sale de tu dispositivo.',
  'bills.telecom.form_aria': 'Revisión de tu permanencia y tu baja',
  'bills.telecom.tab.permanencia': 'Contrato',
  'bills.telecom.tab.baja': 'Baja',
  'bills.telecom.tab.terminal': 'Cobros',
  'bills.telecom.tab.resultado': 'Resultado',
  'bills.telecom.question.permanencia': 'Tu permanencia',
  'bills.telecom.question.penalizacion': 'Penalización pactada',
  'bills.telecom.question.baja': 'Tu baja',
  'bills.telecom.question.aviso': 'Cambios antes de irte',
  'bills.telecom.question.cambio': 'Qué cambió',
  'bills.telecom.question.terminal': 'Terminal',
  'bills.telecom.question.cobros': 'Lo que te cobraron por irte',
  'bills.telecom.question.despues': 'Cobros después de la baja',
  'bills.telecom.has_commitment': '¿Tenías permanencia?',
  'bills.telecom.started_on': 'Inicio',
  'bills.telecom.months': 'Meses',
  'bills.telecom.agreed_penalty': 'Penalización por irte el primer día',
  'bills.telecom.agreed_penalty_hint':
    'La que fija tu contrato para la permanencia entera. Si no la sabes, déjalo vacío.',
  'bills.telecom.exit_requested_on': 'Día en que pediste la baja',
  'bills.telecom.exit_requested_on_hint': 'El de tu solicitud, no el de la última factura.',
  'bills.telecom.change': '¿Te cambiaron las condiciones antes de irte?',
  'bills.telecom.change.none': 'No',
  'bills.telecom.change.notice': 'Sí, con aviso',
  'bills.telecom.change.no_notice': 'Sí, sin aviso',
  'bills.telecom.sent_on': 'Día del aviso',
  'bills.telecom.applies_on': 'Día del cambio',
  'bills.telecom.optional_hint': 'Si no lo sabes, déjalo vacío.',
  'bills.telecom.change_kind': 'El cambio',
  'bills.telecom.change_kind.price_up': 'Subió el precio',
  'bills.telecom.change_kind.service_worse': 'Empeoró el servicio',
  'bills.telecom.change_kind.other': 'Otra cosa',
  'bills.telecom.price_index': '¿Tu contrato liga la subida a algo?',
  'bills.telecom.price_index_hint': 'La cláusula de revisión de precios de tu contrato.',
  'bills.telecom.price_index.ipc': 'Al IPC',
  'bills.telecom.price_index.ipc_plus': 'Al IPC más algo',
  'bills.telecom.price_index.fixed_amount': 'A una cantidad fija',
  'bills.telecom.price_index.none': 'A nada',
  'bills.telecom.price_index.other': 'A otra cosa',
  'bills.telecom.has_handset': '¿Te dieron un móvil u otro terminal subvencionado?',
  'bills.telecom.handset_value': 'Valor del terminal',
  'bills.telecom.handset_kept': '¿Te lo quedas?',
  'bills.telecom.penalty_charged': 'Penalización cobrada',
  'bills.telecom.penalty_charged_hint': 'Si no te cobraron nada por irte, pon 0.',
  'bills.telecom.charged_after': '¿Te cobran días de después de pedir la baja?',
  'bills.telecom.charged_after_hint':
    'Una cuota o un servicio cuyo periodo pasa del día en que pediste la baja.',
  'bills.telecom.line_from': 'Desde',
  'bills.telecom.line_to': 'Hasta',
  'bills.telecom.line_amount': 'Importe de ese periodo',

  'bills.result.title': 'Resultado',
  'bills.result.out_of_scope': 'Fuera de esta revisión',
  'bills.result.totals': 'Por encima de la norma',
  'bills.result.totals_note.electricity':
    'La suma de lo que tu factura cobra por encima de lo que fija la norma. Lo que no cuadra con tus propios precios va en su línea, sin sumarse aquí.',
  'bills.result.totals_note.telecom':
    'La suma de lo que te cobran por encima de lo que permite la norma.',
  'bills.result.recurring': 'Esa diferencia vuelve en cada factura mientras nada cambie.',
  'bills.result.compare': 'Comparar ofertas',
  'bills.result.compare_text':
    'Esta revisión no compara ofertas. La CNMC tiene un comparador oficial con las ofertas que le envían las comercializadoras; tu factura trae un código QR que lleva a él.',
  'bills.result.compare_link': 'Comparador de ofertas de la CNMC',
  'bills.result.channels': 'Dónde informarte gratis',
  'bills.result.channels_text':
    'La Oficina de Atención al Usuario de Telecomunicaciones, del Ministerio, resuelve desacuerdos con operadores.',
  'bills.result.channels_link': 'Oficina de Atención al Usuario de Telecomunicaciones',
  'bills.result.unchecked': 'Lo que esta revisión no mira',
  'bills.result.how': 'Cómo se calcula',
  'bills.result.rules': 'Normas',
  'bills.result.rows': 'Valores oficiales usados',
  'bills.result.restart': 'Empezar de nuevo',

  'bills.documents.consent':
    'Doy mi consentimiento explícito para que una IA lea estos documentos y rellene el formulario. Sé que pueden incluir datos personales, como nombres, direcciones o números de cuenta. Del código de suministro (CUPS) solo queda una huella para reconocer una factura repetida. Se leen en la Unión Europea y no se guardan.',
  'bills.electricity.documents.start_help':
    'Puedes subir tus facturas de la luz para rellenar los datos con lo que se lea en ellas, o escribirlos tú. Antes de revisar nada, confirmas cada dato, factura por factura.',
  'bills.electricity.documents.upload': 'Sube una o varias facturas de la luz',
  'bills.electricity.documents.files_hint':
    'Todas las páginas de tus facturas de la luz y, si los tienes, el contrato o un aviso de cambio de precios, en el orden que sea. Hasta 25 fotos o páginas de PDF en total. Las fotos y las páginas de los PDF se convierten en imágenes en tu dispositivo antes de enviarse.',
  'bills.telecom.documents.start_help':
    'Puedes subir tu contrato y tus facturas de teléfono o internet para rellenar los datos con lo que se lea en ellos, o escribirlos tú. Antes de revisar nada, confirmas cada dato.',
  'bills.telecom.documents.upload':
    'Sube tu contrato y, si las tienes, tus facturas de teléfono o internet',
  'bills.telecom.documents.files_hint':
    'El contrato o sus condiciones de permanencia y, si las tienes, tus facturas: las de la penalización o de después de la baja, y cualquier otra cuyos cobros quieras repasar, en el orden que sea. Hasta 25 fotos o páginas de PDF en total. Las fotos y las páginas de los PDF se convierten en imágenes en tu dispositivo antes de enviarse.',
  'bills.pass.title': 'El informe de tus facturas y la carta',
  'bills.pass.claim_title': 'Qué partidas son y cuánto sale en cada una',
  'bills.pass.letter_note':
    'La carta es una plantilla. Se descarga en tu dispositivo y no se envía desde aquí: usarla o no, y cómo, es decisión tuya.',
  'bills.pass.download_correction_letter':
    'Descargar la carta que pide la factura rectificativa (PDF)',
  'bills.letter.legend': 'Tus datos para la carta (opcional)',
  'bills.letter.id': 'DNI o NIE (opcional)',
  'bills.letter.company': 'Comercializadora',
  'bills.letter.reference': 'Número de contrato',
  'bills.letter.privacy':
    'Estos datos solo se usan para rellenar la carta en tu dispositivo; no se envían ni se guardan.',
  'bills.telecom.charges.title': 'Lo que te cobran',
  'bills.telecom.charges.lead':
    'Cada línea leída en tus facturas, para que reconozcas todo lo que te cobran. Si ves algo que no contrataste tú, pregunta a tu compañía.',
  'bills.telecom.charges.extras':
    'Las líneas marcadas «Extra» son de tarificación adicional o de servicios de terceros: se cobran aparte de tu tarifa. Si no lo contrataste tú, pregunta a tu compañía.',
  'bills.telecom.charges.fees':
    'La factura no dice cuál de las cuotas es la de tu tarifa: comprueba que reconoces cada cuota.',
  'bills.telecom.charges.promotions': 'Descuentos que terminan',
  'bills.telecom.charges.rights': 'Lo que dice la norma',
  'bills.telecom.charges.disconnect':
    'Puedes pedir a tu compañía que desconecte los servicios de tarificación adicional y las llamadas internacionales. Tiene que aceptar la petición por escrito, por teléfono o por internet, y desconectarlos en 10 días como mucho; si no lo hace en ese plazo por una causa que no es tuya, lo que cuesten esos servicios corre de su cuenta.',
  'bills.telecom.charges.unrequested':
    'Si no pediste un servicio, la ley no permite cobrártelo, y no responder a quien te lo presta no cuenta como aceptarlo. Si no lo contrataste tú, pregunta a tu compañía.',
  'bills.telecom.pass.title': 'El informe y las cartas',
  'bills.telecom.pass.claim_title': 'Qué puntos son y cuánto sale en cada uno',
  'bills.telecom.pass.letter_note':
    'Las cartas son plantillas. Se descargan en tu dispositivo y no se envían desde aquí: usarlas o no, y cómo, es decisión tuya.',
  'bills.telecom.pass.download_exit_letter':
    'Descargar la carta sobre la baja tras un cambio de condiciones (PDF, gratis)',
  'bills.telecom.pass.download_penalty_letter':
    'Descargar la carta que pide revisar la penalización (PDF)',
  'bills.telecom.letters.title': 'Carta que puedes descargar gratis',
  'bills.telecom.letters.text':
    'Esta carta dice a tu operador cuándo te avisó del cambio y cuándo pediste la baja, sin cifras, y se descarga gratis. Se genera en tu dispositivo.',
  'bills.telecom.letter.legend': 'Tus datos para las cartas (opcional)',
  'bills.telecom.letter.company': 'Operador',
  'bills.telecom.letter.reference': 'Número de cliente o de contrato',
  'bills.telecom.letter.privacy':
    'Estos datos solo se usan para rellenar las cartas en tu dispositivo; no se envían ni se guardan.',
  'bills.pass.price':
    '4,99 € con IVA incluido. Un solo pago, sin cuenta ni suscripción. El pase dura 7 días y solo vale en este navegador: en ese tiempo puedes leer hasta 15 paquetes de documentos, en cualquier sección, y volver a descargar el informe sin pagar otra vez. En otro dispositivo, en una ventana privada o si borras los datos de navegación, se pierde.',
  'bills.basket.memory':
    'No guardamos nada: tu año vive solo en esta pestaña. Si la cierras o la recargas, vuelve a subir tus facturas. Si pagas, las facturas que ya has revisado esperan en esta pestaña mientras estás en la página de pago y vuelven todas contigo; las leídas que aún no has revisado, no.',
  'bills.basket.year': 'Lo que suman tus facturas',
  'bills.basket.year_note': 'Por encima de la norma, con cada factura contada una sola vez.',
  'bills.basket.add': 'Añadir otra factura',
  'client.bills.unit.day_one': '{n} día',
  'client.bills.unit.day_many': '{n} días',
  'client.bills.unit.month_one': '{n} mes',
  'client.bills.unit.month_many': '{n} meses',
  'client.bills.unit.kw': '{n} kW',
  'client.bills.unit.kwh': '{n} kWh',
  'client.bills.unit.per_kw_day': '{n} €/kW y día',
  'client.bills.unit.per_kw_year': '{n} €/kW y año',
  'client.bills.unit.per_kwh': '{n} €/kWh',
  'client.bills.unit.single': 'monofásico',
  'client.bills.unit.three': 'trifásico',
  'client.bills.error.missing_value': 'Falta este dato.',
  'client.bills.error.missing_choice': 'Elige una respuesta.',
  'client.bills.error.invalid_number': 'Escribe una cifra, con coma para los decimales.',
  'client.bills.error.invalid_date': 'Esa fecha no existe.',
  'client.bills.error.in_future': 'Esa fecha aún no ha llegado.',
  'client.bills.error.not_after_start': 'Tiene que ser posterior a la fecha de inicio.',
  'client.bills.error.days_range': 'Una factura cubre de 1 a 62 días.',
  'client.bills.error.kwh_range': 'Esa cantidad de kWh no cabe en una factura de una casa.',
  'client.bills.error.price_range': 'Ese precio o ese tipo no cabe en una factura.',
  'client.bills.error.power_range': 'La potencia va de 0,1 a 15 kW.',
  'client.bills.error.amount_range': 'Ese importe no cabe en esta revisión.',
  'client.bills.error.count_range': 'Esa cantidad no cabe en esta revisión.',
  'client.bills.error.postcode': 'Escribe un código postal de 5 cifras.',
  'client.bills.item.days': 'Días facturados',
  'client.bills.item.power': 'Término de potencia',
  'client.bills.item.energy': 'Término de energía',
  'client.bills.item.total': 'Total de la factura',
  'client.bills.item.tolls_and_charges_power': 'Peajes y cargos de potencia',
  'client.bills.item.tolls_and_charges_energy': 'Peajes y cargos de energía',
  'client.bills.item.pvpc_eligibility': 'Quién puede tener el PVPC',
  'client.bills.item.pvpc_power_p1': 'Potencia del PVPC en punta',
  'client.bills.item.pvpc_power_p2': 'Potencia del PVPC en valle',
  'client.bills.item.social_bonus_funding': 'Financiación del bono social',
  'client.bills.item.meter': 'Alquiler del contador',
  'client.bills.item.social_bonus': 'Descuento del bono social',
  'client.bills.item.electricity_tax': 'Impuesto eléctrico',
  'client.bills.item.vat': 'IVA',
  'client.bills.item.excess_power': 'Exceso de potencia',
  'client.bills.item.service': 'Servicio aparte de la luz',
  'client.bills.item.exit_penalty': 'Penalización por baja',
  'client.bills.item.power_used': 'Potencia que usaste',
  'client.bills.item.commitment_length': 'Duración de la permanencia',
  'client.bills.item.commitment_penalty': 'Penalización por permanencia',
  'client.bills.item.change_exit': 'Baja tras un cambio de condiciones',
  'client.bills.item.charge_after_exit': 'Cobros después de la baja',
  'client.bills.period.power.p1': 'P1 (punta)',
  'client.bills.period.power.p2': 'P2 (valle)',
  'client.bills.period.energy.p1': 'P1 (punta)',
  'client.bills.period.energy.p2': 'P2 (llano)',
  'client.bills.period.energy.p3': 'P3 (valle)',
  'client.bills.period.energy.all': 'Toda la energía, a un solo precio',
  'client.bills.service.maintenance': 'Mantenimiento',
  'client.bills.service.insurance': 'Seguro',
  'client.bills.service.pack': 'Pack',
  'client.bills.service.other': 'Otro',
  'client.bills.status.matches': 'Cuadra',
  'client.bills.status.does_not_add_up': 'No cuadra',
  'client.bills.status.does_not_add_up_over': 'No cuadra: {importe} de más',
  'client.bills.status.does_not_add_up_under': 'No cuadra: {importe} de menos',
  'client.bills.status.differs_from_official': 'Distinto del valor oficial',
  'client.bills.status.differs_from_official_over': '{importe} por encima del valor oficial',
  'client.bills.status.differs_from_official_under': '{importe} por debajo del valor oficial',
  'client.bills.status.not_on_bill': 'No aparece en tu factura',
  'client.bills.status.tariff_not_allowed': 'El PVPC no admite este contrato',
  'client.bills.status.above_regulated_price': 'Por encima del precio regulado: {importe} de más',
  'client.bills.status.wrong_rate_for_date': 'Tipo distinto del de la fecha de tu factura',
  'client.bills.status.wrong_rate_for_date_over':
    'Tipo distinto del de la fecha de tu factura: {importe} de más',
  'client.bills.status.wrong_rate_for_date_under':
    'Tipo distinto del de la fecha de tu factura: {importe} de menos',
  'client.bills.status.different_base': 'Base distinta',
  'client.bills.status.different_base_over': 'Base distinta: {importe} de más',
  'client.bills.status.different_base_under': 'Base distinta: {importe} de menos',
  'client.bills.status.discount_lower': 'Descuento menor que el de la norma: {importe} menos',
  'client.bills.status.not_allowed_in_pvpc': 'No permitido en el PVPC: {importe}',
  'client.bills.status.not_allowed': 'No permitida con tu contrato: {importe}',
  'client.bills.status.paid_over': 'Por encima de lo que permite la norma: {importe} de más',
  'client.bills.status.above_legal_maximum': 'Por encima del máximo legal',
  'client.bills.status.within_limit': 'Dentro del límite',
  'client.bills.status.charged_after_exit': 'Cobrado después de tu baja: {importe}',
  'client.bills.status.not_applicable': 'No se aplica',
  'client.bills.status.review_it': 'Para revisar',
  'client.bills.status.review_it_amount': 'Para revisar: {importe}, sin sumar',
  'client.bills.status.not_checkable': 'No se puede comprobar',
  'client.bills.status.pending_official_data': 'Pendiente de un dato oficial',
  'client.bills.status.information': 'Información',
  'client.bills.status.depends': 'Depende de algo aún sin decidir',
  'client.bills.status.out_of_scope': 'Esta revisión todavía no cubre tu caso',
  'client.bills.depends.official_value':
    'Depende de una norma o de un dato oficial que aún no está decidido: el total cuenta la lectura más baja.',
  'client.bills.depends.handset_share':
    'Depende de si se debe el terminal entero o solo la parte de la permanencia que faltaba: el total cuenta la lectura más baja.',
  'client.bills.reading.lower_value': 'Con el valor oficial más bajo',
  'client.bills.reading.higher_value': 'Con el valor oficial más alto',
  'client.bills.reading.whole_value': 'Si se debe el terminal entero',
  'client.bills.reading.prorated_value': 'Si se debe solo la parte que faltaba',
  'client.bills.norm.in_force': 'en vigor',
  'client.bills.norm.pending_validation': 'pendiente de convalidación',
  'client.bills.norm.repealed': 'derogada el {fecha}',
  'client.bills.norm.draft': 'en tramitación: no se aplica',
  'client.bills.norm.conditional': 'pendiente de una condición',
  'client.bills.source.since': 'con efectos desde el {desde}',
  'client.bills.source.between': 'con efectos del {desde} al {hasta}',
  'client.bills.row.condition_open': 'pendiente: {condicion}; se sabrá hacia el {fecha}',
  'client.bills.row.condition_met': 'se aplica: se cumplió la condición ({condicion})',
  'client.bills.row.condition_not_met': 'no se aplica: no se cumplió la condición ({condicion})',
  'client.bills.row.doubt.ccf_not_updated_since_2016': 'valor de 2016 sin actualizar',
  'client.bills.total.up_to':
    'Y hasta {importe} en la lectura más alta de lo que aún no está decidido.',
  'client.bills.total.under':
    'Cobrado de menos: {importe}. Va aparte y no se resta de lo cobrado de más.',
  'client.bills.result.lead_over':
    'Con lo que has metido, tu factura cobra en alguna línea más de lo que fija la norma. Abajo está cada línea con su cálculo y su fuente.',
  'client.bills.result.lead_open':
    'Con lo que has metido, hay líneas que no cuadran o que no se pueden comprobar del todo. Abajo está cada línea con su cálculo y su fuente.',
  'client.bills.result.lead_clear':
    'Con lo que has metido, cada línea cuadra con tus propios precios y con lo que fija la norma.',
  'client.bills.result.lead_unnamed':
    'Con lo que has metido, tu factura cobra en alguna línea más de lo que fija la norma. Qué partidas son, con su cálculo y su fuente, va con el pase.',
  'client.bills.result.telecom_lead_over':
    'Con lo que has metido, te cobran más de lo que permite la norma. Abajo está cada punto con su cálculo y su fuente.',
  'client.bills.result.telecom_lead_open':
    'Con lo que has metido, hay puntos que no se pueden comprobar del todo. Abajo está cada uno con su cálculo y su fuente.',
  'client.bills.result.telecom_lead_clear':
    'Con lo que has metido, lo que te cobran queda dentro de lo que permite la norma.',
  'client.bills.result.telecom_lead_nothing':
    'Con lo que has metido no hay penalización ni cobros de después de la baja que comprobar.',
  'client.bills.result.telecom_lead_unnamed':
    'Con lo que has metido, te cobran más de lo que permite la norma. Qué puntos son, con su cálculo y su fuente, va con el pase.',
  'client.bills.telecom.deadline.rule':
    'Si tu compañía te avisa de un cambio en las condiciones del contrato, la ley te deja darte de baja en el mes siguiente al aviso sin pagar la penalización por la permanencia; solo puede seguir cobrándote el terminal subvencionado que te quedes.',
  'client.bills.telecom.deadline.ends': 'El mes siguiente al aviso acaba el {fecha}.',
  'client.bills.renewal.documents.not_renewal':
    'El documento no parece una renovación de precios: comprueba que es la carta que querías revisar.',
  'client.bills.renewal.unit.per_kw_year': '{n} €/kW·año',
  'client.bills.renewal.unit.per_kwh': '{n} €/kWh',
  'client.bills.renewal.lead.ok':
    'Con los precios de la carta, un año de luz sin impuestos pasa de {antes} a {despues} ({porcentaje}).',
  'client.bills.renewal.lead.no_consumption':
    'La carta no da el consumo anual, así que no se puede recalcular su coste. Lo demás sí se revisa.',
  'client.bills.renewal.lead.needs_period_use':
    'Los precios de la carta son por periodos y no sabemos cuánto consumes en cada uno, así que no se recalcula su coste. Lo demás sí se revisa.',
  'client.bills.renewal.title.cost': 'Las cuentas de la carta',
  'client.bills.renewal.title.split': 'Qué parte de los precios es regulada',
  'client.bills.renewal.title.pvpc': 'Frente al PVPC',
  'client.bills.renewal.title.notice': 'El preaviso',
  'client.bills.renewal.title.exit': 'Salir del contrato',
  'client.bills.renewal.title.unchecked': 'Lo que esta revisión no comprueba',
  'client.bills.renewal.cost.no_consumption':
    'Sin el consumo anual no se puede recalcular el coste de la carta.',
  'client.bills.renewal.cost.needs_period_use':
    'Con precios de energía por periodos hace falta el consumo de cada periodo, que la carta no da. No lo inventamos.',
  'client.bills.renewal.cost.current': 'Coste anual actual, sin impuestos: {importe}.',
  'client.bills.renewal.cost.next': 'Coste anual con los precios nuevos, sin impuestos: {importe}.',
  'client.bills.renewal.cost.rise': 'Variación: {porcentaje}.',
  'client.bills.renewal.cost.matches':
    'La carta declara {declarado} sin impuestos: coincide con el recálculo, con menos de 1 € de diferencia.',
  'client.bills.renewal.cost.mismatch':
    'La carta declara {declarado} sin impuestos y el recálculo da {calculado}: hay más de 1 € de diferencia.',
  'client.bills.renewal.taxes.missing':
    'No tenemos los tipos de impuesto eléctrico e IVA del {fecha}, así que no calculamos el coste con impuestos.',
  'client.bills.renewal.taxes.ok':
    'Con impuestos del {fecha} ({impuesto} de impuesto eléctrico y {iva} de IVA): {importe}.',
  'client.bills.renewal.taxes.declared_matches':
    'La carta declara {importe} con impuestos: coincide.',
  'client.bills.renewal.taxes.declared_differs':
    'La carta declara {importe} con impuestos: no coincide con nuestro cálculo.',
  'client.bills.renewal.taxes.conditional':
    'Los impuestos del {fecha} dependen de lo que se decida sobre: {normas}. No elegimos un resultado: estos son los posibles.',
  'client.bills.renewal.taxes.option':
    '{importe} con impuestos, con {impuesto} de impuesto eléctrico y {iva} de IVA, en estos casos:',
  'client.bills.renewal.taxes.if': 'si {condiciones}',
  'client.bills.renewal.taxes.cond_met':
    'se cumple la condición del {norma} ({condicion}; se sabrá hacia el {fecha})',
  'client.bills.renewal.taxes.cond_not_met':
    'no se cumple la condición del {norma} ({condicion}; se sabrá hacia el {fecha})',
  'client.bills.renewal.taxes.cond_again': 'no se cumple esa condición',
  'client.bills.renewal.taxes.decided_by': 'según lo que se decida sobre {norma}',
  'client.bills.renewal.taxes.convalidated': 'el Congreso convalida el {norma}',
  'client.bills.renewal.taxes.not_convalidated': 'el Congreso no convalida el {norma}',
  'client.bills.renewal.taxes.not_convalidated_again': 'el Congreso no lo convalida',
  'client.bills.renewal.taxes.option_rest':
    '{importe} con impuestos, con {impuesto} de impuesto eléctrico y {iva} de IVA, en los demás casos.',
  'client.bills.renewal.taxes.rates': '{impuesto} de impuesto eléctrico y {iva} de IVA',
  'client.bills.renewal.taxes.or': ' o ',
  'client.bills.renewal.taxes.declared_option':
    'La carta declara {importe} con impuestos, que coincide con la opción de {opciones}.',
  'client.bills.renewal.taxes.declared_none':
    'La carta declara {importe} con impuestos, que no coincide con ninguna de estas opciones.',
  'client.bills.renewal.taxes.and': ' y ',
  'client.bills.renewal.taxes.unknown':
    'En estos casos no hay tipo que aplicar al {fecha}, y no se puede calcular el coste con impuestos:',
  'client.bills.renewal.split.intro':
    'Lo regulado son los peajes y cargos del {fecha}; lo demás lo pone la comercializadora. Para cada término, con el precio actual y el nuevo:',
  'client.bills.renewal.split.power_p1': 'Potencia P1',
  'client.bills.renewal.split.power_p2': 'Potencia P2',
  'client.bills.renewal.split.energy_p1': 'Energía P1',
  'client.bills.renewal.split.energy_p2': 'Energía P2',
  'client.bills.renewal.split.energy_p3': 'Energía P3',
  'client.bills.renewal.split.row':
    '{termino}: regulado {regulado}; comercializadora, de {antes} a {despues}.',
  'client.bills.renewal.split.single_price':
    'La carta da un solo precio de energía: se compara con la parte regulada de cada periodo.',
  'client.bills.renewal.split.regulated_changed':
    'Los peajes y cargos cambian entre la fecha de la carta y la de renovación: parte de la subida viene de lo regulado.',
  'client.bills.renewal.split.regulated_same':
    'La subida no viene de lo regulado: los peajes y cargos son los mismos en las dos fechas.',
  'client.bills.renewal.split.regulated_unknown':
    'No tenemos los peajes y cargos del {fecha}, así que no sabemos si lo regulado cambia entre las dos fechas.',
  'client.bills.renewal.split.missing_table':
    'No tenemos los peajes y cargos del {fecha}, así que no se separa lo regulado de lo que pone la comercializadora.',
  'client.bills.renewal.split.conditional_one':
    'Los peajes y cargos de esa fecha dependen de {normas}, que todavía no se ha decidido, así que no se separan.',
  'client.bills.renewal.split.conditional_many':
    'Los peajes y cargos de esa fecha dependen de estas normas, que todavía no se han decidido: {normas}. Por eso no se separan.',
  'client.bills.renewal.pvpc.no_data':
    'No hay precios del PVPC cargados para hacer la comparación.',
  'client.bills.renewal.pvpc.missing_table':
    'No tenemos los peajes, los cargos o el margen del PVPC del {fecha}, así que no se compara con el PVPC.',
  'client.bills.renewal.pvpc.conditional_one':
    'Los peajes, los cargos o el margen del PVPC de la fecha de la renovación dependen de {normas}, que todavía no se ha decidido, así que no se compara con el PVPC.',
  'client.bills.renewal.pvpc.conditional_many':
    'Los peajes, los cargos o el margen del PVPC de la fecha de la renovación dependen de estas normas, que todavía no se han decidido: {normas}. Por eso no se compara con el PVPC.',
  'client.bills.renewal.pvpc.no_consumption': 'Sin el consumo anual no se compara con el PVPC.',
  'client.bills.renewal.pvpc.needs_period_use':
    'Con precios de energía por periodos hace falta el consumo de cada periodo para comparar con el PVPC, y la carta no lo da.',
  'client.bills.renewal.pvpc.annual':
    'Con tu consumo y tu potencia, el PVPC del {desde} al {hasta} habría costado {importe} al año, sin impuestos.',
  'client.bills.renewal.pvpc.annual_partial':
    'Solo hay {periodo} publicados del PVPC, del {desde} al {hasta}, no un año entero. Con tu consumo y tu potencia, y la media de ese tiempo, el PVPC costaría {importe} al año, sin impuestos.',
  'client.bills.renewal.pvpc.next':
    'Los precios nuevos de la carta cuestan {importe} al año, sin impuestos.',
  'client.bills.renewal.pvpc.difference': 'Diferencia (carta menos PVPC): {diferencia}.',
  'client.bills.renewal.pvpc.average':
    'Es la media simple de todas las horas de ese rango, sin el perfil de consumo de REE.',
  'client.bills.renewal.pvpc.doubt': 'El margen del PVPC puede estar desfasado: {motivo}.',
  'client.bills.renewal.pvpc.informative': 'Es un dato para comparar, no una recomendación.',
  'client.bills.renewal.notice.meets':
    'La antelación cumple: {dias} entre la carta ({carta}) y la renovación ({renovacion}), y la carta llegó aparte de la factura.',
  'client.bills.renewal.notice.short':
    'La antelación no llega a un mes: {dias} entre la carta ({carta}) y la renovación ({renovacion}).',
  'client.bills.renewal.notice.short_with_bill':
    'La antelación no llega a un mes: {dias} entre la carta ({carta}) y la renovación ({renovacion}). Además, la carta vino junto a la factura, y la norma pide el aviso de manera separada a ella.',
  'client.bills.renewal.notice.separate_unknown':
    'La fecha alcanza el mes de antelación: {dias} entre la carta ({carta}) y la renovación ({renovacion}). Si la carta llegó aparte de la factura, no lo sabemos, así que no damos el aviso por cumplido.',
  'client.bills.renewal.notice.not_checked_before':
    'La carta es del {carta}, anterior al {desde}, cuando empezó a regir esta norma. Esta revisión no comprueba el preaviso de cartas anteriores a esa fecha.',
  'client.bills.renewal.notice.not_separate':
    'La carta vino junto a la factura, y la norma pide el aviso por escrito y de manera separada a ella.',
  'client.bills.renewal.exit.free':
    'La carta cambia los precios. Desde el 12-06-2026, quien recibe un aviso así tiene derecho a rescindir el contrato sin coste alguno, y el contrato tiene que permitir rescindirlo sin penalización si se modifican sus cláusulas.',
  'client.bills.renewal.exit.no_change':
    'La carta no cambia ninguno de los precios que has escrito, así que esta revisión no valora la salida del contrato.',
  'client.bills.renewal.exit.not_checked_before':
    'La carta es del {carta}, anterior al {desde}, cuando empezaron a regir estas normas. Esta revisión no comprueba la salida del contrato con cartas anteriores a esa fecha.',
  'client.bills.renewal.unchecked.content':
    'El contenido que debe llevar el aviso: lo fijará una orden ministerial que aún no hemos localizado.',
  'client.bills.renewal.unchecked.deadlines':
    'Los plazos que la carta pida para comunicar la baja o la oposición a la renovación.',
  'client.bills.renewal.unchecked.other':
    'Otras condiciones del contrato, y la parte de gas si la carta también la trata.',
  'client.bills.result.lead_out_of_scope': 'Esta revisión todavía no cubre lo que has metido.',
  'client.bills.pass.issued':
    'Pago recibido. Ya puedes descargar el informe y, si tu revisión tiene cifras para ella, la carta.',
  'client.bills.pass.offer':
    'Revisa tu año entero: con un pase de 4,99 € ves qué partidas son, con su cálculo y su fuente, y revisas hasta ~15 lecturas durante 7 días, en cualquier sección. Descargas el informe de tus facturas y, si alguna línea pasa de la norma, la carta que pide la factura rectificativa.',
  'client.bills.telecom.pass.offer':
    'Con un pase de 4,99 € ves qué puntos son, con su cálculo y su fuente, descargas el informe de tu baja y, si la penalización pasa de lo que permite la norma, la carta que pide revisarla, y revisas hasta ~15 lecturas durante 7 días, en cualquier sección.',
  'client.bills.basket.title_one': 'Tu año: 1 factura revisada',
  'client.bills.basket.title_many': 'Tu año: {n} facturas revisadas',
  'client.bills.basket.bill': 'Factura del {desde} al {hasta}',
  'client.bills.basket.bill_counted': '{factura} · por encima de la norma: {importe}',
  'client.bills.basket.bill_duplicate':
    '{factura} · es la misma que otra de tu año (mismo suministro y periodo) y no cuenta dos veces.',
  'client.bills.basket.duplicate':
    'Es la misma que otra factura de tu año (mismo suministro y periodo) y no cuenta dos veces.',
  'client.bills.basket.recurring': 'Se repite en más de una factura: {partidas}.',
  'client.bills.basket.recurring_unnamed':
    'Al menos una partida pasa de la norma en más de una factura. Cuáles son, con su cálculo y su fuente, va con el pase.',
  'client.bills.basket.estimate':
    'Estimación, no una cifra de tus facturas, y no se suma a ningún total: si lo que se repite ({partidas}) siguiera igual, en un año serían unos {importe}.',
  'client.bills.basket.estimate_unnamed':
    'Estimación, no una cifra de tus facturas, y no se suma a ningún total: si lo que se repite siguiera igual, en un año serían unos {importe}.',
  'client.bills.basket.next_one': 'Revisar la siguiente factura leída (queda 1)',
  'client.bills.basket.next_many': 'Revisar la siguiente factura leída (quedan {n})',
  'client.bills.documents.several':
    'Se han leído {n} facturas. Se revisan de una en una: ahora ves la más antigua y, en su resultado, puedes pasar a la siguiente.',
  'client.bills.documents.more_services':
    'Tu factura cobra {n} servicios aparte de la luz y esta revisión pregunta por dos: se han puesto los dos primeros.',
  'client.bills.documents.both_regularizations':
    'Tu factura regulariza facturas anteriores a tu cargo y a tu favor: el importe de la regularización queda para que lo metas tú.',
  'client.bills.documents.truncated':
    'Tus documentos traen más facturas o líneas de las que caben en una lectura, así que puede faltar alguna.',
  'client.bills.documents.check.period_end_before_start':
    'En alguna factura, la lectura actual leída no va después de la anterior: revisa las dos fechas.',
  'client.bills.documents.check.days_mismatch':
    'En alguna factura, los días facturados leídos no son los que van de una lectura a otra: revisa las fechas y los días.',
  'client.bills.documents.check.lines_do_not_sum':
    'En alguna factura, las líneas leídas no suman la base del IVA: revisa sus importes.',
  'client.bills.documents.check.vat_base_mismatch':
    'En alguna factura, la base y el IVA leídos suman más que el total: revisa esas cifras.',
  'client.bills.documents.check.duplicate_bill':
    'Has subido dos veces una factura del mismo suministro y periodo: en tu año cuenta una sola vez.',
  'client.bills.documents.telecom.started_on':
    'El inicio de la permanencia es la fecha del contrato. Si empezó otro día, como el de la instalación, pon ese día.',
  'client.bills.documents.telecom.check.period_end_before_start':
    'En alguna factura, el final del periodo leído va antes de su inicio: revisa las fechas.',
  'client.bills.documents.telecom.check.lines_above_total':
    'En alguna factura, los cobros leídos suman más que su total: revisa sus importes.',
  'client.bills.documents.telecom.quote.agreedPenalty':
    'Lo que dice tu contrato sobre la penalización',
  'client.bills.documents.telecom.quote.priceIndex':
    'Lo que dice tu contrato sobre los cambios de precio',
  'client.bills.documents.telecom.quote_note':
    'Copiado tal cual del documento: compáralo con lo que pones aquí.',
  'client.bills.report.generated': 'eslojusto.es · {fecha}',
  'client.bills.report.footer':
    'eslojusto.es informa sobre tus derechos y no da asesoramiento. Normas y tablas según su estado el {fecha}.',
  'client.bills.report.reviews': 'Línea por línea',
  'client.bills.report.year': 'Lo que suman tus facturas',
  'client.bills.report.counted': 'Por encima de la norma',
  'client.bills.report.row': 'Valor oficial usado: {norma} · {estado}',
  'client.bills.electricity.report.title': 'Revisión de tus facturas de la luz',
  'client.bills.electricity.report.intro':
    'Este informe compara cada factura de la luz que revisaste con tus propios precios y con lo que fija la norma, con los datos que confirmaste. Cada factura cuenta una sola vez, lo cobrado de menos va aparte y la estimación a un año no se suma a ningún total. Informa sobre la norma y no es asesoramiento jurídico.',
  'client.bills.electricity.report.filename': 'eslojusto-informe-facturas-luz.pdf',
  'client.bills.electricity.report.official.heading': 'Tus cifras frente a las oficiales',
  'client.bills.electricity.report.official.intro':
    'Tu energía junto al precio del PVPC de los mismos días y tu potencia junto a la que usaste, solo con datos oficiales. Son cifras para que las conozcas: no dicen qué tarifa ni qué potencia contratar.',
  'client.bills.electricity.report.official.unavailable':
    'No se han podido cargar los precios oficiales del PVPC: este apartado no está en el informe. Vuelve a descargarlo en un momento.',
  'client.bills.electricity.report.official.energy': 'Tu energía y el PVPC de esos días',
  'client.bills.electricity.report.official.energy_period':
    '{periodo}: {kwh} a {tuPrecio}, {tuCoste}. Al precio medio del PVPC de esas horas, {pvpcPrecio}: {pvpcCoste}.',
  'client.bills.electricity.report.official.energy_single':
    'Toda tu energía, {kwh} a {tuPrecio}, {tuCoste}. Al precio medio del PVPC de todas las horas de esos días, {pvpcPrecio}: {pvpcCoste}.',
  'client.bills.electricity.report.official.energy_total':
    'En total, tu energía cuesta {tuCoste} y, al precio medio del PVPC de esos días, costaría unos {pvpcCoste}.',
  'client.bills.electricity.report.official.single_note':
    'Tu factura cobra toda la energía a un solo precio, sin separarla por periodos: se compara con la media de todas las horas.',
  'client.bills.electricity.report.official.estimate':
    'Es una estimación: el PVPC cambia cada hora y la cifra real depende de a qué horas gastaste. Los dos precios llevan dentro los peajes y cargos; las cifras van sin descuentos ni impuestos.',
  'client.bills.electricity.report.official.who':
    'El PVPC solo lo ofrecen las comercializadoras de referencia, a personas físicas y microempresas con hasta 10 kW en cada periodo.',
  'client.bills.electricity.report.official.pvpc_bill':
    'Esta factura ya es del PVPC: su energía es la que publica Red Eléctrica hora a hora.',
  'client.bills.electricity.report.official.pending':
    'Pendiente de un dato oficial: aún no están cargados los precios del PVPC de todos los días de esta factura.',
  'client.bills.electricity.report.official.power': 'Tu potencia y la que usaste',
  'client.bills.electricity.report.official.power_period':
    '{periodo}: {contratada} contratados; la potencia máxima que usaste en el último año, {maxima}. Cada kW contratado cuesta {porKw} al año con tus precios; los {sobrantes} por encima de la máxima que usaste, {coste} al año.',
  'client.bills.electricity.report.official.power_period_no_price':
    '{periodo}: {contratada} contratados; la potencia máxima que usaste en el último año, {maxima}.',
  'client.bills.electricity.report.official.power_unknown':
    '{periodo}: {contratada} contratados; tu factura no dice la potencia máxima que usaste.',
  'client.bills.electricity.report.official.power_above':
    'En {periodo}, la potencia máxima que usaste ({maxima}) pasa de la contratada ({contratada}).',
  'client.bills.electricity.report.official.power_change':
    'La potencia contratada solo se puede cambiar una vez cada 12 meses.',
  'client.bills.electricity.report.official.source_pvpc': 'Precios del PVPC: {fuente}',
  'client.bills.electricity.report.official.period.p1': 'Punta (P1)',
  'client.bills.electricity.report.official.period.p2': 'Llano (P2)',
  'client.bills.electricity.report.official.period.p3': 'Valle (P3)',
  'client.bills.electricity.report.official.power_period.p1': 'Punta',
  'client.bills.electricity.report.official.power_period.p2': 'Valle',
  'client.bills.electricity.report.official.power_in.p1': 'punta',
  'client.bills.electricity.report.official.power_in.p2': 'valle',
  'client.bills.telecom.charges.bill': 'Factura',
  'client.bills.telecom.charges.bill_issued': 'Factura del {fecha}',
  'client.bills.telecom.charges.bill_period': 'Factura del {desde} al {hasta}',
  'client.bills.telecom.charges.bill_operator': '{factura} · {operador}',
  'client.bills.telecom.charges.kind.fixed_fee': 'Cuotas de tus servicios',
  'client.bills.telecom.charges.kind.premium_rate':
    'Tarificación adicional: números 80x y 90x, SMS premium',
  'client.bills.telecom.charges.kind.third_party':
    'Servicios de terceros y compras cargadas a la factura',
  'client.bills.telecom.charges.kind.handset': 'Plazos de un terminal',
  'client.bills.telecom.charges.kind.penalty': 'Penalizaciones',
  'client.bills.telecom.charges.kind.other': 'Otros cobros',
  'client.bills.telecom.charges.kind.discount': 'Descuentos',
  'client.bills.telecom.charges.extra': 'Extra',
  'client.bills.telecom.charges.no_concept': 'Concepto sin leer',
  'client.bills.telecom.charges.period': 'Del {desde} al {hasta}',
  'client.bills.telecom.charges.period_from': 'Desde el {desde}',
  'client.bills.telecom.charges.period_to': 'Hasta el {hasta}',
  'client.bills.telecom.charges.promotion_ends':
    '{concepto}: termina el {fecha}. Desde el día siguiente, tu factura será {importe} más alta, sin contar el IVA.',
  'client.bills.telecom.charges.promotion_ended':
    '{concepto}: terminó el {fecha}. Desde el día siguiente, tu factura es {importe} más alta, sin contar el IVA.',
  'client.bills.telecom.report.title': 'Revisión de tu baja de teléfono o internet',
  'client.bills.telecom.report.intro':
    'Este informe compara la penalización y los cobros de tu baja con lo que permite la norma, con los datos que confirmaste en la revisión. Informa sobre la norma y no es asesoramiento jurídico.',
  'client.bills.telecom.report.exit': 'Tu baja',
  'client.bills.telecom.report.filename': 'eslojusto-informe-baja-telefono.pdf',
  'client.bills.letter.regards': 'Un saludo.',
  'client.bills.letter.retailer': 'Comercializadora',
  'client.bills.letter.reference': 'Número de contrato',
  'client.bills.letter.correction.title_one': 'Petición de factura rectificativa',
  'client.bills.letter.correction.title_many': 'Petición de facturas rectificativas',
  'client.bills.letter.correction.intro_one':
    'Te escribo por una factura de la luz en la que algunas líneas pasan de lo que fija la norma. En cada una pongo lo facturado, lo que fija la norma y la diferencia:',
  'client.bills.letter.correction.intro_many':
    'Te escribo por {n} facturas de la luz en las que algunas líneas pasan de lo que fija la norma. En cada una pongo lo facturado, lo que fija la norma y la diferencia:',
  'client.bills.letter.correction.line':
    '{linea}: facturado, {facturado}; lo que fija la norma, {norma}; diferencia, {diferencia}.',
  'client.bills.letter.correction.line_discount':
    '{linea}: descuento aplicado, {facturado}; lo que fija la norma, {norma}; diferencia, {diferencia}.',
  'client.bills.letter.correction.line_difference': '{linea}: diferencia, {diferencia}.',
  'client.bills.letter.correction.total': 'En total, las diferencias suman {importe}.',
  'client.bills.letter.correction.lowest':
    'Alguna de estas cifras depende de un dato que admite más de una lectura: es la de la lectura que da menos diferencia.',
  'client.bills.letter.correction.refund':
    'El art. 45.2 del Reglamento que aprueba el Real Decreto 88/2026 dice que, si el comercializador ha facturado cantidades superiores a las debidas, en relación con la energía o con el acceso a las redes, deben devolverse todas las cantidades indebidamente facturadas en la primera facturación siguiente, sin fraccionarlas, con los intereses del tipo de interés legal del dinero más 150 puntos básicos.',
  'client.bills.letter.correction.ask':
    'Te pido que revises estas líneas y me envíes una factura rectificativa de cada factura, o que me expliques por escrito en qué se basa cada importe.',
  'client.bills.letter.correction.filename': 'eslojusto-carta-factura-rectificativa.pdf',
  'client.bills.telecom.letter.operator': 'Operador',
  'client.bills.telecom.letter.reference': 'Número de cliente o de contrato',
  'client.bills.telecom.letter.exit.title': 'Baja tras un cambio de condiciones',
  'client.bills.telecom.letter.exit.notice':
    'El {aviso} me comunicaste un cambio en las condiciones de mi contrato.',
  'client.bills.telecom.letter.exit.notice_applies':
    'El {aviso} me comunicaste un cambio en las condiciones de mi contrato, que se aplicaba desde el {aplica}.',
  'client.bills.telecom.letter.exit.request':
    'El {baja} pedí la baja, dentro del mes siguiente a esa comunicación.',
  'client.bills.telecom.letter.exit.rule':
    'El art. 67.8 de la Ley 11/2022, General de Telecomunicaciones, recoge el derecho a rescindir el contrato sin contraer ningún coste adicional cuando el operador anuncia cambios en las condiciones contractuales, salvo que sean exclusivamente en beneficio del usuario, de naturaleza estrictamente administrativa y sin efectos negativos, o impuestos por una norma, y dice que ese derecho puede ejercerse en el plazo de un mes a partir de la comunicación.',
  'client.bills.telecom.letter.exit.handset_kept':
    'Conservo el terminal subvencionado que venía con el contrato. El art. 67.10 de la misma ley dice que, cuando se tiene derecho a rescindir el contrato antes de que acabe el periodo fijado, no se abona ninguna compensación excepto por el equipo terminal subvencionado que se conserve.',
  'client.bills.telecom.letter.exit.handset_returned':
    'No conservo el terminal que venía con el contrato.',
  'client.bills.telecom.letter.exit.ask':
    'Te pido que revises la penalización que me has cobrado por esta baja.',
  'client.bills.telecom.letter.exit.ask_handset':
    'Te pido que revises la penalización que me has cobrado por esta baja y que me indiques cómo calculas lo que corresponde al terminal que conservo.',
  'client.bills.telecom.letter.exit.filename': 'eslojusto-carta-baja-cambio-condiciones.pdf',
  'client.bills.telecom.letter.penalty.title': 'Revisión de la penalización por permanencia',
  'client.bills.telecom.letter.penalty.body':
    'Mi contrato tenía una permanencia de {meses} desde el {inicio}, hasta el {fin}, con una penalización pactada de {pactada}. El {baja} pedí la baja: había cumplido {cumplidos} de permanencia y quedaban {pendientes}. Me cobraste {cobrada} de penalización.',
  'client.bills.telecom.letter.penalty.rule':
    'El art. 62.5 del texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios dice que la penalización por baja o cese prematuro será proporcional al número de días no efectivos del compromiso de permanencia acordado.',
  'client.bills.telecom.letter.penalty.over':
    'En proporción a los {pendientes} que quedaban de {total}, la penalización llega a {maximo}; la cobrada pasa de esa cifra en {diferencia}.',
  'client.bills.telecom.letter.penalty.ask':
    'Te pido que revises esta penalización y me respondas por escrito.',
  'client.bills.telecom.letter.penalty.filename': 'eslojusto-carta-penalizacion-permanencia.pdf',
  'client.bills.unchecked.electricity.agreed_price':
    'Si el precio que te cobran es el que pactaste: hace falta tu contrato.',
  'client.bills.unchecked.electricity.price_notice':
    'Si te avisaron con un mes de antelación antes de una subida de precio.',
  'client.bills.unchecked.electricity.pvpc_hourly_energy':
    'El término de energía del PVPC hora a hora: necesita tu consumo de cada hora.',
  'client.bills.unchecked.electricity.other_tariff':
    'Qué tarifa u oferta encaja con tu consumo: esta revisión no compara ofertas.',
  'client.bills.unchecked.electricity.regional_rules': 'Las normas de tu comunidad autónoma.',
  'client.bills.unchecked.electricity.earlier_regularizations':
    'Las regularizaciones de facturas anteriores.',
  'client.bills.unchecked.telecom.agreed_price': 'Si el precio que te cobran es el que pactaste.',
  'client.bills.unchecked.telecom.service_cuts': 'Las compensaciones por cortes del servicio.',
  'client.bills.unchecked.telecom.premium_rate_services':
    'Si pediste tú los servicios de tarificación adicional o de terceros que te cobran: solo lo sabes tú.',
  'client.bills.unchecked.telecom.unrequested_services':
    'Si contrataste cada cuota que te cobran: solo lo sabes tú.',
  'client.bills.calculation.scope.canary_ceuta_melilla':
    'Esta revisión todavía no cubre tu territorio: en Canarias, Ceuta y Melilla la luz lleva otros impuestos y otros horarios.',
  'client.bills.calculation.scope.over_15kw':
    'Esta revisión todavía no cubre tu potencia: es para la tarifa 2.0TD, de hasta 15 kW.',
  'client.bills.calculation.scope.not_2_0td':
    'Esta revisión todavía no cubre tu tarifa: es para la tarifa 2.0TD de los hogares.',
  'client.bills.calculation.scope.issued_before_2026_06_12':
    'Esta revisión todavía no cubre tu factura: es para facturas emitidas desde el 12-06-2026, cuando empezaron a regir las reglas de facturación del Real Decreto 88/2026.',
  'client.bills.calculation.scope.self_consumption_surplus':
    'Esta revisión todavía no cubre el autoconsumo con excedentes.',
  'client.bills.calculation.scope.exit_before_2022':
    'Esta revisión todavía no cubre tu baja: la penalización proporcional rige para bajas desde el 01-01-2022.',
  'client.bills.calculation.tolerance.line':
    'Ninguna norma fija cómo se redondea: una línea a un céntimo o menos de la cuenta cuadra.',
  'client.bills.calculation.tolerance.total':
    'En el total se admiten hasta dos céntimos de diferencia por redondeo.',
  'client.bills.calculation.readings.both_bases':
    'Ninguna norma dice si un año bisiesto se divide entre 365 o 366 días: cuadra con cualquiera de las dos cuentas.',
  'client.bills.calculation.arithmetic.days':
    'Del {from} al {to} van {days}: el día de la lectura anterior no se factura y el de la actual sí.',
  'client.bills.calculation.arithmetic.days_mismatch': 'Tu factura dice {billed}.',
  'client.bills.calculation.arithmetic.power_per_day': '{kw} × {price} × {days} = {euros}.',
  'client.bills.calculation.arithmetic.power_per_year': '{kw} × {price} × {days} / 365 = {euros}.',
  'client.bills.calculation.arithmetic.energy': '{kwh} × {price} = {euros}.',
  'client.bills.calculation.arithmetic.total':
    'Las líneas que has metido, con los descuentos restados, suman {euros}.',
  'client.bills.calculation.arithmetic.price_change_without_segments':
    'El precio cambió dentro del periodo y tu factura no da cada tramo aparte: sin los días de cada precio no se rehace la cuenta.',
  'client.bills.calculation.arithmetic.billed': 'Tu factura cobra {euros}.',
  'client.bills.calculation.arithmetic.refund_next_bill':
    'El Real Decreto 88/2026 (art. 45.2) prevé que lo facturado de más, de la energía o del acceso a las redes, se devuelva entero en la primera factura siguiente, sin fraccionarlo, con el interés legal del dinero más 150 puntos básicos.',
  'client.bills.calculation.arithmetic.under_settled_later':
    'Lo cobrado de menos va aparte y no se resta de lo cobrado de más; según el Real Decreto 88/2026 (art. 45.2), la comercializadora puede repartir la diferencia en tantas facturas mensuales como meses pasaron desde el error, sin pasar de un año.',
  'client.bills.calculation.official.missing':
    'No hay valor oficial publicado para el {day}: no se usa el de antes en su lugar.',
  'client.bills.calculation.official.pending':
    'El valor oficial depende de una norma que aún no está decidida: nada de esta línea se suma hasta que se sepa.',
  'client.bills.calculation.tolls.power':
    'Peajes y cargos de potencia por {p1} en punta y {p2} en valle, por los días de tu factura: {euros}.',
  'client.bills.calculation.tolls.energy':
    'Peajes y cargos de energía por los kWh de cada periodo: {euros}.',
  'client.bills.calculation.tolls.not_on_bill':
    'Tu factura no los desglosa. La Resolución de 28 de abril de 2021 de la Dirección General de Política Energética y Minas pide que la factura los muestre.',
  'client.bills.calculation.tolls.energy_price_change':
    'Los peajes y cargos de energía cambian dentro del periodo y no se sabe qué kWh van a cada precio: no se comprueban.',
  'client.bills.calculation.tolls.energy_one_price':
    'Tu factura cobra toda la energía a un solo precio, sin separarla por periodos, y no se sabe qué kWh van a cada uno: los peajes y cargos de energía no se comprueban.',
  'client.bills.calculation.tolls.free_market_price':
    'En el mercado libre, que tu precio quede por debajo de los peajes y cargos no va contra ninguna norma: no se marca.',
  'client.bills.calculation.pvpc.power_over_10kw':
    'El PVPC es para potencias de hasta 10 kW, y tienes {p1} en punta y {p2} en valle.',
  'client.bills.calculation.pvpc.holder_not_allowed':
    'El PVPC es para personas físicas y microempresas.',
  'client.bills.calculation.pvpc.holder_unknown':
    'El PVPC es para personas físicas y microempresas; sin saber a nombre de quién está el contrato no se comprueba.',
  'client.bills.calculation.pvpc.eligible':
    'Tu contrato tiene la potencia y el titular que pide el PVPC.',
  'client.bills.calculation.pvpc.not_reference_retailer':
    'El PVPC solo lo dan las comercializadoras de referencia, y has dicho que la tuya no lo es.',
  'client.bills.calculation.pvpc.retailer_unknown':
    'El PVPC solo lo dan las comercializadoras de referencia; sin saber si la tuya lo es no se comprueba.',
  'client.bills.calculation.pvpc.power_p1':
    'Término de potencia del PVPC en punta por {kw}, por los días de tu factura: {euros}.',
  'client.bills.calculation.pvpc.power_p2':
    'Término de potencia del PVPC en valle por {kw}, por los días de tu factura: {euros}.',
  'client.bills.calculation.pvpc.margin_not_updated':
    'Incluye el margen de comercialización de 3,113 €/kW y año de la Orden ETU/1948/2016: es un valor de 2016 sin actualizar.',
  'client.bills.calculation.pvpc.margin_differs':
    'Si tu comercializadora usa otro margen, la diferencia sale de ahí; sin una norma posterior que lo fije, no se le pone cifra.',
  'client.bills.calculation.funding.days':
    'Financiación del bono social por los días de tu factura, con el valor de cada día: {euros}.',
  'client.bills.calculation.funding.not_on_bill':
    'Tu factura no muestra la financiación del bono social.',
  'client.bills.calculation.funding.free_market_above':
    'En el mercado libre la cobra por encima del valor de la orden; ninguna norma leída dice que tenga que ser ese valor, así que no se le pone cifra.',
  'client.bills.calculation.meter.cap':
    'El alquiler regulado de un contador {phase} por {days} es como mucho {euros}: el precio al mes por 12 meses, repartido por días.',
  'client.bills.calculation.meter.owned': 'Con el contador en propiedad no hay alquiler que pagar.',
  'client.bills.calculation.meter.three_phase_on_single':
    'Tu factura cobra un contador trifásico y tu suministro es monofásico.',
  'client.bills.calculation.meter.phase_unknown':
    'Cobra más que el precio de un contador monofásico; sin saber si el tuyo es trifásico no se comprueba.',
  'client.bills.calculation.tax.rate_depends':
    'El tipo de esa fecha depende de una condición aún sin decidir: se hacen las dos cuentas y el total cuenta la más baja.',
  'client.bills.calculation.tax.wrong_rate':
    'Tu factura aplica el {percent}, que no es el tipo de su fecha de cargo o límite de pago.',
  'client.bills.calculation.tax.wrong_rate_unprinted':
    'La cuota sale con un tipo de otra fecha, no con el de la fecha de cargo o límite de pago de tu factura.',
  'client.bills.calculation.tax.different_base':
    'Con el tipo de esa fecha, la diferencia sale de la base: la cuota no corresponde a las líneas que has metido.',
  'client.bills.calculation.tax.parts_either':
    'Ninguna norma leída dice si los descuentos, el exceso de potencia, los servicios, la penalización o las regularizaciones entran en la base: cuadra tanto si entran como si no.',
  'client.bills.calculation.electricity_tax.not_on_bill':
    'Tu factura no muestra el impuesto eléctrico.',
  'client.bills.calculation.electricity_tax.rate':
    'Tipo del impuesto eléctrico el {date}, fecha de cargo o límite de pago de tu factura: {percent}, que da {euros}.',
  'client.bills.calculation.electricity_tax.base':
    'Base: la potencia y la energía, con la financiación del bono social y sin el bono social: {euros}.',
  'client.bills.calculation.electricity_tax.funding_either':
    'Ninguna fuente leída dice si la financiación del bono social entra en la base: cuadra con ella y sin ella.',
  'client.bills.calculation.electricity_tax.minimum':
    'El impuesto no baja de 1 € por MWh: por {kwh}, {euros}.',
  'client.bills.calculation.electricity_tax.meter_outside':
    'La diferencia sale solo de meter el alquiler del contador en la base. Una consulta de la Dirección General de Tributos lo deja fuera, pero no está leída en su texto original: no se le pone cifra.',
  'client.bills.calculation.vat.not_on_bill': 'Tu factura no muestra el IVA.',
  'client.bills.calculation.vat.rate':
    'IVA el {date}, fecha de cargo o límite de pago de tu factura: {percent}, que da {euros}.',
  'client.bills.calculation.vat.base':
    'Base: todo lo cobrado, con el impuesto eléctrico y el alquiler del contador: {euros}.',
  'client.bills.calculation.vat.power_at_limit':
    'Tienes {kw} contratados: un decreto rebaja el IVA con potencia «inferior a» 10 kW y el siguiente con «inferior o igual a» 10 kW, así que se hacen las dos cuentas.',
  'client.bills.calculation.vat.power_periods_apart':
    'Una de tus potencias queda dentro del límite del IVA reducido y la otra no: se hacen las dos cuentas.',
  'client.bills.calculation.vat.severe_reduced':
    'Con el bono social de vulnerable severo, el IVA reducido se aplica sea cual sea tu potencia.',
  'client.bills.calculation.vat.severe_unknown':
    'Con el bono social de vulnerable severo el IVA reducido puede aplicarse sea cual sea la potencia; sin saber tu categoría se hacen las dos cuentas.',
  'client.bills.calculation.vat.meter_reduced':
    'La diferencia sale solo del tipo del alquiler del contador. Una consulta de la Dirección General de Tributos lo pone al tipo reducido, pero no está leída en su texto original: no se le pone cifra.',
  'client.bills.calculation.bonus.free_market':
    'El bono social solo existe en el PVPC de una comercializadora de referencia, y tu factura no es de ese tipo.',
  'client.bills.calculation.bonus.category_unknown':
    'Sin saber si tu bono es de vulnerable o de vulnerable severo no se comprueba el descuento.',
  'client.bills.calculation.bonus.kwh_so_far_unknown':
    'El descuento tiene un tope de kWh al año; sin los kWh con descuento de tus facturas anteriores de este año no se comprueba.',
  'client.bills.calculation.bonus.cap':
    'kWh con descuento en esta factura según el tope más bajo del Real Decreto 897/2017, repartido por días: {kwh}.',
  'client.bills.calculation.bonus.lowest':
    'Con el {percent} de descuento, lo menos que puede descontar es {euros}.',
  'client.bills.calculation.bonus.discounted_kwh': 'Tu factura dice {kwh} con descuento.',
  'client.bills.calculation.excess.no_maximeter':
    'Con la tarifa 2.0TD y sin maxímetro, al pasar de tu potencia salta el limitador y no se factura exceso. La circular que lo dice no está entre las normas que lee esta revisión, así que el importe se muestra sin sumarlo.',
  'client.bills.calculation.excess.maximeter':
    'Con maxímetro, el exceso de potencia se factura según la Circular 3/2020 de la CNMC; esta revisión no lo calcula.',
  'client.bills.calculation.excess.maximeter_unknown':
    'Sin saber si tu contador tiene maxímetro no se comprueba el exceso de potencia.',
  'client.bills.calculation.service.pvpc':
    'Una factura del PVPC solo puede cobrar el suministro de luz.',
  'client.bills.calculation.service.requested':
    'Dices que lo pediste: se muestra como dato y no se marca.',
  'client.bills.calculation.service.not_requested':
    'Un servicio aparte de la luz solo se puede cobrar si lo pediste, y dices que no lo pediste.',
  'client.bills.calculation.service.requested_unknown':
    'Un servicio aparte de la luz solo se puede cobrar si lo pediste, y le toca a la comercializadora acreditarlo. Como no sabes si lo pediste, se muestra su importe sin sumarlo.',
  'client.bills.calculation.exit.before_rules':
    'Las reglas del Real Decreto 88/2026 sobre la penalización por baja rigen desde el 12-06-2026.',
  'client.bills.calculation.exit.not_person':
    'La regla del Real Decreto 88/2026 es para contratos a nombre de una persona.',
  'client.bills.calculation.exit.terms_unknown':
    'Sin saber si tu precio era fijo y si el contrato ya se había prorrogado no se comprueba.',
  'client.bills.calculation.exit.not_fixed':
    'Con precio variable o indexado, una persona con tarifa 2.0TD no paga penalización por irse.',
  'client.bills.calculation.exit.renewed':
    'Después de la primera prórroga, una persona con tarifa 2.0TD no paga penalización por irse.',
  'client.bills.calculation.exit.fixed_first_term':
    'Con precio fijo y antes de la primera prórroga cabe una penalización de hasta el 5 % de la energía estimada que quedaba; la orden que fija cómo se estima aún no se ha publicado, así que no se comprueba.',
  'client.bills.calculation.power.contracted':
    'Potencia contratada: {p1} en punta y {p2} en valle.',
  'client.bills.calculation.power.max_used':
    'La potencia máxima que usaste en los últimos 12 meses, según tu factura: {p1} en punta y {p2} en valle.',
  'client.bills.calculation.power.max_used_p1':
    'La potencia máxima que usaste en punta en los últimos 12 meses, según tu factura: {p1}.',
  'client.bills.calculation.power.max_used_p2':
    'La potencia máxima que usaste en valle en los últimos 12 meses, según tu factura: {p2}.',
  'client.bills.calculation.power.max_used_unknown':
    'Tu factura trae también la potencia máxima que usaste en los últimos 12 meses.',
  'client.bills.calculation.power.p1_cost_year':
    'Cada kW de punta cuesta {euros} al año con tu precio de potencia.',
  'client.bills.calculation.power.change_once_a_year':
    'La potencia contratada se puede cambiar una vez cada 12 meses (Real Decreto 88/2026, art. 38).',
  'client.bills.calculation.commitment.over_maximum':
    'Tu permanencia es de {months}, y la ley pone un máximo de {maximum} para los consumidores.',
  'client.bills.calculation.commitment.agreed_unknown':
    'Sin la penalización que fija tu contrato no se calcula la parte proporcional.',
  'client.bills.calculation.commitment.proportional':
    'Penalización pactada {agreed} × {left} que faltaban / {total} de permanencia = {euros}.',
  'client.bills.calculation.commitment.ended':
    'Tu permanencia acabó el {end}: ya no cabe penalización por ella.',
  'client.bills.calculation.commitment.over_maximum_penalty':
    'Tu permanencia pasa del máximo de {maximum}: con una más corta el límite sería menor, así que lo cobrado no se da por dentro del límite.',
  'client.bills.calculation.change.before_rules':
    'La Ley 11/2022 rige para bajas desde el 30-06-2022.',
  'client.bills.calculation.change.no_notice':
    'Un cambio de condiciones se avisa con un mes de antelación, y en el mes siguiente puedes irte sin penalización. Sin aviso no está claro desde cuándo corre ese mes, así que no se le pone cifra.',
  'client.bills.calculation.change.short_notice':
    'El aviso llegó el {sent} y el cambio se aplicaba el {applies}, con menos de un mes de antelación: el derecho a irte sin penalización se mantiene, pero no está claro desde cuándo corre el mes, así que no se le pone cifra.',
  'client.bills.calculation.change.exit_before_notice':
    'Pediste la baja antes del aviso del cambio.',
  'client.bills.calculation.change.exit_after_month':
    'Pediste la baja después del {last}, pasado el mes siguiente al aviso.',
  'client.bills.calculation.change.index_cpi':
    'Tu contrato liga la subida al IPC. Según la sentencia del Tribunal de Justicia de la Unión Europea del {judgment}, una subida así no da derecho a irte sin penalización; esa sentencia es anterior a la ley actual.',
  'client.bills.calculation.change.index_unsettled':
    'La subida sigue el IPC más algo o una cantidad fija: no está claro si cuenta como cambio de condiciones, así que no se le pone cifra.',
  'client.bills.calculation.change.other_unsettled':
    'No todo cambio deja irse sin penalización: no lo hacen los que te benefician, los solo administrativos ni los que impone una norma. No se le pone cifra.',
  'client.bills.calculation.change.no_penalty':
    'Pediste la baja dentro del mes siguiente al aviso, que acaba el {last}: no cabe penalización por la permanencia.',
  'client.bills.calculation.change.handset_whole':
    'Lo único que se puede seguir cobrando es el terminal subvencionado que te quedas: {euros}.',
  'client.bills.calculation.change.handset_prorated':
    'Solo la parte de la permanencia que faltaba: {value} × {left} / {total} = {euros}.',
  'client.bills.calculation.after_exit.effective':
    'Pediste la baja el {requested}; tiene efecto como tarde dos días hábiles después, el {effective}, sin contar sábados, domingos ni festivos nacionales.',
  'client.bills.calculation.after_exit.calendar_missing':
    'Falta el calendario de festivos nacionales de {year}: no se calcula el día en que la baja tiene efecto.',
  'client.bills.calculation.after_exit.charged':
    'Del {from} al {to} se cobran {euros} de después del día en que tu baja tiene efecto.',
  'client.bills.calculation.after_exit.margin_day':
    'El {day} es el día justo después: un festivo de tu comunidad podría mover un día la baja, así que se muestra sin sumar.',

  'case.next': 'Sigue leyendo',
  'span.months': '{n} meses',
  'span.year': '{n} año',
  'span.years': '{n} años',
  'final_pay.app_name': 'Calculadora de finiquito',
  'rental.topic.example': 'Ejemplo.',
  'rental.topic.norms': 'Normas',
  'legal.translation':
    'Esta página es una traducción: si algo no coincide, vale la versión en castellano.',
  'legal.translation_link': 'Leer en castellano',
  'landing.hub.finiquito.anchor': 'Calcula tu finiquito',
  'landing.hub.paro.anchor': 'Calcula cuánto paro vas a cobrar',

  'landing.resignation.name': 'Finiquito por baja voluntaria',
  'landing.resignation.title': 'Finiquito por baja voluntaria 2026: calcúlalo y compáralo',
  'landing.resignation.description':
    'En la baja voluntaria no hay indemnización, pero sí vacaciones, pagas y salario pendiente. Calcula tu finiquito y compáralo con lo que te ofrecen.',
  'landing.resignation.h1': 'Finiquito por baja voluntaria: cuánto te corresponde',
  'landing.resignation.lead':
    'Si te vas por decisión propia, la empresa te debe lo que ya has ganado. Calcula el mínimo legal de tu finiquito por baja voluntaria y compáralo con lo que te ofrecen.',
  'landing.resignation.guide_title': 'Qué lleva el finiquito por baja voluntaria',
  'landing.resignation.faq.1.question': '¿Tengo derecho a finiquito si me voy de la empresa?',
  'landing.resignation.faq.1.answer':
    'Sí. El finiquito es lo que ya has ganado y aún no has cobrado: el salario de los días trabajados del último mes, las vacaciones no disfrutadas y la parte generada de las pagas extra si no van prorrateadas. Te corresponde igual si te vas tú (art. 49.2 ET).',
  'landing.resignation.faq.2.question': '¿Hay indemnización en la baja voluntaria?',
  'landing.resignation.faq.2.answer':
    'No. La dimisión no genera indemnización (art. 49.1.d ET). La excepción son las salidas que la ley trata como un despido, como la del art. 50 ET por un incumplimiento grave de la empresa, que suele declarar un juzgado.',
  'landing.resignation.faq.3.question': '¿Me pueden descontar el preaviso si no lo doy?',
  'landing.resignation.faq.3.answer':
    'El preaviso de una dimisión lo fija tu convenio o la costumbre del lugar (art. 49.1.d ET). Si tu convenio lo prevé y no lo das, la empresa puede descontar del finiquito los días que falten, a razón de tu salario diario. Si no sabes cuántos días fija tu convenio, la revisión no puede calcular ese descuento y lo marca como «no se puede comprobar».',
  'landing.resignation.faq.4.question': '¿Tengo paro si pido la baja voluntaria?',
  'landing.resignation.faq.4.answer':
    'Por regla general, no: dejar el trabajo por decisión propia no es situación legal de desempleo (art. 267.2.a LGSS). Hay excepciones, como un traslado, una modificación sustancial de tus condiciones que te perjudique (art. 41.3 ET), impagos graves o la violencia de género o sexual (art. 267.1.a.5.º LGSS).',
  'landing.resignation.faq.5.question': '¿Qué plazo hay para pedir lo que falta en el finiquito?',
  'landing.resignation.faq.5.answer':
    'Para cantidades como el salario pendiente, las vacaciones o las pagas extra, un año desde el fin del contrato (art. 59.1 ET).',

  'landing.unfair_dismissal.name': 'Despido improcedente',
  'landing.unfair_dismissal.title': 'Despido improcedente: indemnización y finiquito, al céntimo',
  'landing.unfair_dismissal.description':
    '33 días por año con un tope de 720, o 45 hasta 2012 si empezaste antes. Calcula tu indemnización y tu finiquito con el artículo de cada cifra.',
  'landing.unfair_dismissal.h1': 'Despido improcedente: indemnización y finiquito',
  'landing.unfair_dismissal.lead':
    'La indemnización por despido improcedente se calcula en días de salario por mes trabajado. Calcula la tuya con tus fechas, junto con el resto del finiquito, y compárala con lo que te ofrecen.',
  'landing.unfair_dismissal.guide_title':
    'Cómo se calcula la indemnización por despido improcedente',
  'landing.unfair_dismissal.faq.1.question':
    '¿Cuántos días por año se pagan en un despido improcedente?',
  'landing.unfair_dismissal.faq.1.answer':
    '33 días de salario por año trabajado, con un tope de 24 mensualidades, que son 720 días (art. 56.1 ET). El tiempo se cuenta en meses, y una fracción de mes cuenta como un mes entero, como hace la guía del CGPJ.',
  'landing.unfair_dismissal.faq.2.question': '¿Y si empecé a trabajar antes de 2012?',
  'landing.unfair_dismissal.faq.2.answer':
    'El tiempo hasta el 11 de febrero de 2012 se paga a 45 días por año y el de después a 33 (disposición transitoria 11.ª ET). El total no puede pasar de 720 días, salvo que el primer tramo ya los supere; en ese caso cuenta ese tramo, con un máximo de 42 mensualidades (1.260 días).',
  'landing.unfair_dismissal.faq.3.question': '¿Readmisión o indemnización? ¿Quién decide?',
  'landing.unfair_dismissal.faq.3.answer':
    'Cuando un despido se declara improcedente, la empresa elige en cinco días entre readmitirte o pagarte la indemnización (art. 56.1 ET). Si te readmite, también te debe los salarios de tramitación (art. 56.2 ET). Si eres representante legal de la plantilla, la elección es tuya (art. 56.4 ET).',
  'landing.unfair_dismissal.faq.4.question': '¿El despido improcedente da paro?',
  'landing.unfair_dismissal.faq.4.answer':
    'Sí. Cualquier despido es situación legal de desempleo (art. 267.1.a.3.º LGSS). Además hacen falta 360 días cotizados en los últimos 6 años, entre otros requisitos.',
  'landing.unfair_dismissal.faq.5.question': '¿Qué plazo hay para impugnar un despido?',
  'landing.unfair_dismissal.faq.5.answer':
    '20 días hábiles desde el despido (art. 59.4 ET). Es corto, y un despacho laboralista, un despacho de graduado social o un sindicato pueden decirte cómo se aplica a tu caso.',

  'landing.fixed_term_end.name': 'Finiquito por fin de contrato temporal',
  'landing.fixed_term_end.title': 'Finiquito por fin de contrato 2026: calcúlalo y compáralo',
  'landing.fixed_term_end.description':
    '12 días por año de indemnización, salvo en sustitución y formación, más vacaciones y pagas. Calcula tu finiquito y compáralo con lo que te ofrecen.',
  'landing.fixed_term_end.h1': 'Finiquito por fin de contrato temporal',
  'landing.fixed_term_end.lead':
    'Cuando llega la fecha de fin de tu contrato temporal, te deben el finiquito y, según el tipo de contrato, una indemnización. Calcula las dos cosas con tus fechas y compáralas con lo que te ofrecen.',
  'landing.fixed_term_end.guide_title': 'Qué te deben al acabar un contrato temporal',
  'landing.fixed_term_end.faq.1.question': '¿Tengo derecho a finiquito si se me acaba el contrato?',
  'landing.fixed_term_end.faq.1.answer':
    'Sí. Al acabar cualquier contrato te deben el salario de los días trabajados del último mes, las vacaciones no disfrutadas y la parte generada de las pagas extra que no vayan prorrateadas (art. 49.2 ET).',
  'landing.fixed_term_end.faq.2.question':
    '¿Cuánta indemnización hay al acabar un contrato temporal?',
  'landing.fixed_term_end.faq.2.answer':
    '12 días de salario por año, en proporción a los días trabajados (art. 49.1.c ET). Si el contrato empezó en 2011 o antes son 8 días; en 2012, 9; en 2013, 10; y en 2014, 11 (disposición transitoria 8.ª ET). Los contratos de sustitución y los formativos no tienen indemnización, ni los firmados antes del 4 de marzo de 2001 (disposición transitoria 8.ª.2 ET).',
  'landing.fixed_term_end.faq.3.question': '¿Me tienen que avisar de que se acaba el contrato?',
  'landing.fixed_term_end.faq.3.answer':
    'Si el contrato duró más de un año, la empresa tiene que avisarte con 15 días de antelación (art. 49.1.c ET). La revisión cuenta como pendientes de pago los días de ese preaviso que no te dieron.',
  'landing.fixed_term_end.faq.4.question': '¿Y si se me acaba el contrato estando de baja médica?',
  'landing.fixed_term_end.faq.4.answer':
    'La revisión calcula el finiquito con las fechas, el salario y los días de vacaciones que indiques. No tiene en cuenta la baja médica ni lo que pasa con su prestación al acabar el contrato: eso no lo comprobamos.',
  'landing.fixed_term_end.faq.5.question': '¿El fin de contrato da paro?',
  'landing.fixed_term_end.faq.5.answer':
    'Sí, salvo que el contrato lo terminaras tú (art. 267.1.a.6.º LGSS). Además hacen falta 360 días cotizados en los últimos 6 años, que pueden venir de varios contratos.',

  'landing.not_agreed.name': 'Firmar el finiquito como «no conforme»',
  'landing.not_agreed.title': 'Recibí no conforme en el finiquito: qué significa',
  'landing.not_agreed.description':
    'Qué significa poner «no conforme» al recibir el finiquito, qué cambia y qué no, y los plazos. Antes, compara lo que te ofrecen con el mínimo legal.',
  'landing.not_agreed.h1': 'Firmar el finiquito como «no conforme»',
  'landing.not_agreed.lead':
    'Antes de firmar el finiquito, puedes comparar partida por partida lo que te ofrecen con el mínimo legal. Elige cómo terminó tu contrato y escribe las cifras de la propuesta.',
  'landing.not_agreed.guide_title': 'Qué significa firmar «no conforme»',
  'landing.not_agreed.faq.1.question': '¿Qué pasa si firmo el finiquito como «no conforme»?',
  'landing.not_agreed.faq.1.answer':
    'Añadir «recibí no conforme» o «no conforme» no cambia lo que te paga la empresa: deja escrito que no estás de acuerdo con alguna cantidad. Lo contamos solo como información: qué hacer en tu caso puede valorarlo un despacho laboralista, un despacho de graduado social o un sindicato.',
  'landing.not_agreed.faq.2.question': '¿Es obligatorio firmar el finiquito?',
  'landing.not_agreed.faq.2.answer':
    'El art. 49.2 ET no dice que tengas que firmarlo. Lo que regula es que la empresa entregue una propuesta del documento de liquidación con lo que te debe y que puedas pedir que esté presente alguien de la representación legal de la plantilla al firmar.',
  'landing.not_agreed.faq.3.question': '¿Puedo pedir que esté presente alguien de la plantilla?',
  'landing.not_agreed.faq.3.answer':
    'Sí. La persona trabajadora puede pedir la presencia de un representante legal de la plantilla en el momento de firmar el finiquito, y si no lo pide, el documento lo hace constar (art. 49.2 ET).',
  'landing.not_agreed.faq.4.question': '¿Qué plazo hay si una cantidad no cuadra?',
  'landing.not_agreed.faq.4.answer':
    'Para el salario pendiente, las vacaciones, las pagas extra o la indemnización por fin de contrato temporal, un año (art. 59.1 ET). En un despido, el plazo para impugnarlo es de 20 días hábiles (art. 59.4 ET).',

  'landing.benefit.name': 'Calcula cuánto paro vas a cobrar',
  'landing.benefit.title': 'Calcular el paro 2026: cuánto cobrarás cada mes',
  'landing.benefit.description':
    'El 70 % de tu base los primeros 180 días y el 60 % después, entre 560 € y 1.575 € al mes en 2026. Calcula tu paro con tus fechas y tu salario.',
  'landing.benefit.h1': 'Calcula cuánto paro vas a cobrar',
  'landing.benefit.lead':
    'Con las fechas de tu contrato, tu salario y tus hijos o hijas a cargo, estima cuánto paro cobrarías al mes y durante cuánto tiempo. Al final verás también tu finiquito.',
  'landing.benefit.guide_title': 'Cómo se calcula el paro',
  'landing.benefit.faq.1.question': '¿Cuánto paro me corresponde?',
  'landing.benefit.faq.1.answer':
    'El 70 % de tu base reguladora los primeros 180 días y el 60 % después (art. 270.2 LGSS). La base es la media de lo cotizado por desempleo en los últimos 180 días, sin horas extra (art. 270.1 LGSS). En 2026 cada mes queda entre 560 € y 1.575 € brutos, según tus hijos o hijas a cargo.',
  'landing.benefit.faq.2.question': '¿El paro se calcula en bruto o en neto?',
  'landing.benefit.faq.2.answer':
    'Las cifras son brutas. De ellas se descuenta un 4,85 % de la base para la Seguridad Social (Orden PJC/297/2026) y el IRPF que corresponda. Esta calculadora no da una cifra neta.',
  'landing.benefit.faq.3.question': '¿Cuánto es el paro máximo en 2026?',
  'landing.benefit.faq.3.answer':
    'Con el IPREM en 600 €, el máximo es de 1.225 € al mes sin hijos o hijas a cargo, 1.400 € con uno y 1.575 € con dos o más; el mínimo, 560 € sin hijos o hijas y 749 € con alguno (art. 270.3 LGSS y cuantías del SEPE).',
  'landing.benefit.faq.4.question': '¿Qué ceses dan derecho a paro?',
  'landing.benefit.faq.4.answer':
    'Cualquier despido y el fin de un contrato temporal que no terminaste tú son situación legal de desempleo; la baja voluntaria no, salvo excepciones (art. 267 LGSS).',
  'landing.benefit.faq.5.question': '¿En qué plazo se pide el paro?',
  'landing.benefit.faq.5.answer':
    'En los 15 días siguientes al fin del contrato, o al fin de las vacaciones no disfrutadas que te pague el finiquito, y antes tienes que inscribirte como demandante de empleo. Pedirlo más tarde resta días de paro (arts. 266 y 268 LGSS). Que sean días hábiles lo indica el SEPE.',

  'landing.benefit_duration.name': 'Cuánto paro te corresponde según el tiempo trabajado',
  'landing.benefit_duration.title': 'Cuánto paro te toca por año trabajado',
  'landing.benefit_duration.description':
    'Con 360 días cotizados en 6 años tienes 120 días de paro, y cada 180 más suman 60, hasta 720. La escala completa y tu cálculo con tus fechas.',
  'landing.benefit_duration.h1': 'Cuánto paro te corresponde según el tiempo trabajado',
  'landing.benefit_duration.lead':
    'La duración del paro sale de los días cotizados en los últimos 6 años. Escribe las fechas de tu contrato y, si quieres, las de otros trabajos, y verás cuántos días te corresponden.',
  'landing.benefit_duration.guide_title': 'La escala del paro por tiempo trabajado',
  'landing.benefit_duration.faq.1.question':
    '¿Cuántos días cotizados hacen falta para cobrar el paro?',
  'landing.benefit_duration.faq.1.answer':
    'Al menos 360 días cotizados por desempleo en los 6 años anteriores, que no hayas usado ya para otro paro (arts. 266 y 269.1 LGSS). Pueden venir de varios trabajos.',
  'landing.benefit_duration.faq.2.question': '¿Cuánto paro me corresponde por 6 meses trabajados?',
  'landing.benefit_duration.faq.2.answer':
    'Con seis meses no se llega a los 360 días que exige la prestación contributiva. Si en los últimos 6 años trabajaste en otros sitios, esos días pueden sumar hasta llegar (art. 269.1 LGSS).',
  'landing.benefit_duration.faq.3.question': '¿Cuánto paro se acumula por año trabajado?',
  'landing.benefit_duration.faq.3.answer':
    'De 360 a 539 días cotizados (alrededor de un año) dan 120 días de paro. Desde ahí, cada 180 días cotizados más suman 60 días de paro, hasta el máximo de 720 días con 2.160 cotizados (art. 269.1 LGSS).',
  'landing.benefit_duration.faq.4.question': '¿Cuentan las vacaciones no disfrutadas?',
  'landing.benefit_duration.faq.4.answer':
    'Sí. Las vacaciones pagadas en el finiquito y no disfrutadas cuentan como días cotizados (art. 269.4 LGSS), así que pueden sumar algo al total.',

  'landing.benefit_resignation.name': '¿Hay paro si pides la baja voluntaria?',
  'landing.benefit_resignation.title': '¿Hay paro si pides la baja voluntaria?',
  'landing.benefit_resignation.description':
    'Dejar el trabajo por decisión propia no da paro, salvo un traslado, un cambio sustancial que te perjudique, impagos graves o violencia de género o sexual.',
  'landing.benefit_resignation.h1': '¿Hay paro si pides la baja voluntaria?',
  'landing.benefit_resignation.lead':
    'Por regla general, no, pero hay excepciones. Aquí tienes la regla, los casos en los que irte sí da paro y la revisión de tu finiquito por baja voluntaria.',
  'landing.benefit_resignation.guide_title': 'La baja voluntaria y el paro',
  'landing.benefit_resignation.faq.1.question': '¿Tengo derecho a paro si me voy de la empresa?',
  'landing.benefit_resignation.faq.1.answer':
    'Por regla general, no: cesar voluntariamente no es situación legal de desempleo (art. 267.2.a LGSS). Las excepciones son irte por un traslado, por una modificación sustancial de tus condiciones que te perjudique (art. 41.3 ET), por un incumplimiento grave de la empresa o por violencia de género o sexual (art. 267.1.a.5.º LGSS).',
  'landing.benefit_resignation.faq.2.question':
    '¿Y si después de la baja voluntaria empiezo otro trabajo?',
  'landing.benefit_resignation.faq.2.answer':
    'Lo que se mira es cómo termina ese nuevo contrato: si acaba por despido o por fin de contrato temporal, es situación legal de desempleo (art. 267.1.a LGSS). Si la nueva empresa lo termina durante el periodo de prueba, cuenta solo si han pasado tres meses desde tu baja voluntaria (art. 267.1.a.7.º LGSS).',
  'landing.benefit_resignation.faq.3.question': '¿Puedo irme por impagos y cobrar el paro?',
  'landing.benefit_resignation.faq.3.answer':
    'La ley lo prevé cuando la empresa incumple de forma grave, como no pagarte o pagarte tarde una y otra vez (art. 50 ET y art. 267.1.a.5.º LGSS). Esa salida la suele declarar un juzgado.',
  'landing.benefit_resignation.faq.4.question': '¿Hay finiquito en la baja voluntaria?',
  'landing.benefit_resignation.faq.4.answer':
    'Sí. Aunque no haya paro ni indemnización, te deben el salario pendiente, las vacaciones no disfrutadas y la parte generada de las pagas extra (art. 49.2 ET).',

  'landing.objective_dismissal.name': 'Finiquito por despido objetivo',
  'landing.objective_dismissal.title': 'Finiquito por despido objetivo 2026: calcúlalo y compáralo',
  'landing.objective_dismissal.description':
    '20 días por año con un tope de 12 mensualidades y 15 días de preaviso, o su pago. Calcula tu finiquito y compáralo con el despido improcedente.',
  'landing.objective_dismissal.h1': 'Finiquito por despido objetivo: 20 días y preaviso',
  'landing.objective_dismissal.lead':
    'En un despido objetivo te deben una indemnización de 20 días por año y 15 días de preaviso. Calcula las dos con tus fechas, junto con el resto del finiquito, y compáralas con lo que te ofrecen.',
  'landing.objective_dismissal.guide_title': 'Cómo se calcula el despido objetivo',
  'landing.objective_dismissal.faq.1.question': '¿Cuánto es la indemnización por despido objetivo?',
  'landing.objective_dismissal.faq.1.answer':
    '20 días de salario por año trabajado, con un tope de 12 mensualidades (art. 53.1.b ET). La guía del CGPJ, tras la STS 651/2026, cuenta ese tope como 360 días. El tiempo se cuenta en meses, y una fracción de mes cuenta como un mes entero.',
  'landing.objective_dismissal.faq.2.question':
    '¿Me tienen que dar preaviso en un despido objetivo?',
  'landing.objective_dismissal.faq.2.answer':
    'Sí, 15 días desde la comunicación del despido hasta que surte efecto. Si la empresa no lo da, los días que falten se pagan (art. 53.1.c ET).',
  'landing.objective_dismissal.faq.3.question': '¿Qué diferencia hay con el despido improcedente?',
  'landing.objective_dismissal.faq.3.answer':
    'El improcedente se paga a 33 días por año, con un tope de 720 días (art. 56.1 ET). Si un despido objetivo se declara improcedente, la indemnización pasa a calcularse así. La revisión te enseña las dos cifras.',
  'landing.objective_dismissal.faq.4.question': '¿El despido objetivo da paro?',
  'landing.objective_dismissal.faq.4.answer':
    'Sí. La extinción por causas objetivas es situación legal de desempleo (art. 267.1.a.4.º LGSS).',

  'landing.benefit_disciplinary.name': 'Paro después de un despido disciplinario',
  'landing.benefit_disciplinary.title': 'Despido disciplinario y paro: sí tienes derecho, y cuánto',
  'landing.benefit_disciplinary.description':
    'Un despido disciplinario da paro, aunque sea procedente o no lo impugnes (art. 268.4 LGSS). Qué ceses dan paro y cuánto cobrarías con tus datos.',
  'landing.benefit_disciplinary.h1': '¿Un despido disciplinario da derecho a paro? Sí',
  'landing.benefit_disciplinary.lead':
    'Un despido disciplinario también da derecho a paro si cumples el resto de requisitos. Escribe tus datos y verás cuánto cobrarías y durante cuánto tiempo.',
  'landing.benefit_disciplinary.guide_title': 'El despido disciplinario y el paro',
  'landing.benefit_disciplinary.faq.1.question': '¿Tengo paro con un despido disciplinario?',
  'landing.benefit_disciplinary.faq.1.answer':
    'Sí. El despido es situación legal de desempleo (art. 267.1.a.3.º LGSS), y la ley añade que no hace falta impugnarlo para cobrar el paro (art. 268.4 LGSS).',
  'landing.benefit_disciplinary.faq.2.question':
    '¿Me pueden denegar el paro por un despido disciplinario?',
  'landing.benefit_disciplinary.faq.2.answer':
    'No por el tipo de despido. Lo que sí se exige son los requisitos de siempre: 360 días cotizados en los últimos 6 años, inscribirte como demandante de empleo y suscribir el acuerdo de actividad, entre otros (art. 266 LGSS).',
  'landing.benefit_disciplinary.faq.3.question': '¿Qué ceses no dan derecho a paro?',
  'landing.benefit_disciplinary.faq.3.answer':
    'Dejar el trabajo por decisión propia, salvo excepciones como un traslado o impagos graves de la empresa (art. 267.2.a y 267.1.a.5.º LGSS), y el fin de un contrato temporal que terminaste tú (art. 267.1.a.6.º LGSS).',
  'landing.benefit_disciplinary.faq.4.question': '¿Hay indemnización en un despido disciplinario?',
  'landing.benefit_disciplinary.faq.4.answer':
    'Si se declara procedente, no (art. 55.7 ET). Si se declara improcedente, se calcula como un despido improcedente, a 33 días por año (art. 56 ET). El finiquito te corresponde en cualquier caso.',
} as const satisfies Record<string, string>;

export type Key = keyof typeof es;
