const { pages } = require('./novel_acts12.js');
const { p, d, sep, blank, poetic, sectionTitle, chapterHeading, actDivider } = require('./novel_ecuador.js');
const { Document, Packer, Paragraph, TextRun, AlignmentType, HeadingLevel, PageBreak, BorderStyle } = require('/home/claude/.npm-global/lib/node_modules/docx');
const fs = require('fs');

// ═══════════════════════════════════════════
// ACTO III: LA SANGRE DE LOS DIOSES
// ═══════════════════════════════════════════
pages.push(actDivider('Acto III — La Sangre de los Dioses'));

// ── CAP 10 ──
pages.push(chapterHeading('Capítulo X', 'El Consejo del Río'));
pages.push(blank(120));
pages.push(p('Fue la noche más larga que ninguno recordaría, y ninguno se había preparado para ser la versión de sí mismo que esa noche exigió.'));
pages.push(p('Estuvieron hablando hasta el amanecer, no del plan —el plan emergió casi solo, con la lógica cruel de los planes que nacen cuando no hay opción— sino de todo lo demás. De lo que cada uno estaba dispuesto a perder. De lo que cada uno tenía miedo de descubrir en sí mismo si las cosas salían mal.'));
pages.push(p('Tomás fue el primero en decir lo que nadie había dicho:'));
pages.push(d('Si hacemos esto y falla, algunos de nosotros no van a salir bien. Hay que saberlo antes.'));
pages.push(p('Silencio. El Chibunga siguió.'));
pages.push(d('Lo sé —dijo Kinti.'));
pages.push(d('Lo sé —dijo Diego.'));
pages.push(p('Leonor miró el río.'));
pages.push(d('También lo sé. Y lo hago igual.'));
pages.push(p('Tomás la miró con afecto serio, del tipo que no necesita palabras blandas.'));
pages.push(d('Entonces hay que ser precisos —dijo—. Nada de valentía estúpida.'));
pages.push(p('El plan era esto: Leonor saldría hacia Quito antes del amanecer del día siguiente, con los documentos de Bautista Quishpe cosidos al forro de su capa. Tomaría el Camino Real que subía por el callejón interandino. Había un arriero conocido que viajaba regularmente entre Riobamba y Quito y que podía darle protección sin hacer preguntas si el pago era suficiente.'));
pages.push(p('Diego usaría su posición de escribano para crear una demora burocrática en los procedimientos del visitador —el tipo de enredo de papeles que alguien en su posición podía crear sin que pareciera deliberado.'));
pages.push(p('Tomás hablaría con los hombres libres del valle. No para una rebelión —eso sería suicida— sino para asegurarse de que si algo pasaba, hubiera gente suficiente que supiera lo que había sucedido. El silencio protege a los poderosos. El ruido, a veces, protege a los débiles.'));
pages.push(p('Y Kinti fue a ver al visitador.'));
pages.push(sep());
pages.push(p('Fue a la mañana siguiente, antes del alba, cuando el frío del páramo estaba en su punto más duro y el Chimborazo tenía esa claridad fría de los objetos vistos desde muy cerca.'));
pages.push(p('No porque fuera valiente. Porque entendió que si ella ocupaba al visitador durante las horas críticas, los otros tendrían más tiempo. Era la lógica fría de quien acepta ser el señuelo.'));
pages.push(p('Sebastián la recibió solo, en su oficina provisional, sin sorpresa aparente. Como si la hubiera estado esperando.'));
pages.push(d('Kinti —dijo—. Pensé que vendrías tú y no tu hermano.'));
pages.push(d('Mi hermano está enfermo.'));
pages.push(d('Eso tiene remedio —dijo él—. Siéntate.'));
pages.push(p('Kinti se sentó. No tenía plan más allá de hablar y ganar tiempo. Lo que dijo salió de esa parte de ella donde vivían las palabras que no pasaban por la prudencia:'));
pages.push(d('Usted dice que el dolor cura. Yo he visto curar sin dolor. He visto plantas que cierran heridas sin quemar la piel. ¿Por qué prefiere usted el fuego?'));
pages.push(p('Sebastián la miró con genuino interés.'));
pages.push(d('Porque el fuego es honesto —respondió—. Una planta suaviza. El fuego transforma. La transformación real siempre duele.'));
pages.push(d('¿Y si alguien no quiere ser transformado?'));
pages.push(d('Nadie sabe lo que quiere hasta que no tiene más opción que quererlo.'));
pages.push(p('Kinti pensó: ahí está. Ahí está lo que hace de este hombre algo más peligroso que un tirano ordinario. No ejerce el poder por codicia ni por crueldad irreflexiva. Lo ejerce por convicción genuina. Y no hay nada más difícil de combatir que la convicción.'));
pages.push(d('Mi pueblo —dijo ella, con cuidado— tenía sus propios ritos de dolor. Ayunos, pruebas de resistencia, noches en el páramo. No eran tan diferentes a lo que usted describe.'));
pages.push(d('La diferencia —dijo Sebastián, inclinándose levemente— es que los suyos servían a apus y huacas. Los míos sirven al Dios verdadero.'));
pages.push(d('¿Y cómo sabe cuál es verdadero?'));
pages.push(d('Porque el mío ganó.'));
pages.push(p('Kinti guardó silencio. Era la respuesta más honesta que había recibido de un español en su vida. Y la más aterradora.'));
pages.push(p('La cicatriz le picó.'));

// ── CAP 11 ──
pages.push(chapterHeading('Capítulo XI', 'El Camino Real'));
pages.push(blank(120));
pages.push(p('Leonor salió en la oscuridad previa al amanecer con los documentos de Bautista Quishpe cosidos al forro interior de su capa y la dirección del oidor escrita en un papel que se comería si era necesario.'));
pages.push(p('El arriero se llamaba Aurelio Landázuri, era de Latacunga, gordo y de pocas palabras, y tenía la apariencia de un hombre que ha prosperado en el callejón interandino por la combinación de conocer cada piedra del Camino Real y hacer las preguntas justas y no más. Cuando Leonor llegó a su posada antes del amanecer con la cantidad acordada, la miró con los ojos entornados de quien calcula riesgos.'));
pages.push(d('¿Viene su padre con usted?'));
pages.push(d('No.'));
pages.push(d('¿Tiene permiso de él para viajar sola?'));
pages.push(d('Tengo diecinueve años, señor Landázuri. No necesito permiso de nadie.'));
pages.push(p('El arriero la miró un momento más y luego hizo un gesto con la cabeza.'));
pages.push(d('Suba al mulo. Partimos antes de que aclare.'));
pages.push(p('El Camino Real entre Riobamba y Quito era uno de los más transitados de la Audiencia: cuatro días a buen paso, con paradas en los tambos que el sistema colonial había heredado de los incas y que seguían funcionando con la inercia de las estructuras que sirven a todos los poderes por igual. El camino subía al páramo, cruzaba las faldas del Cotopaxi, bajaba hacia el valle de Latacunga, volvía a subir. Era un camino de cambios bruscos de temperatura y de paisaje que a Leonor le recordó que el mundo era más grande y más complicado de lo que cualquier mapa podía mostrar.'));
pages.push(p('Llevaba los documentos cosidos a su cuerpo. Los sentía como un latido adicional.'));
pages.push(p('Al segundo día de camino, a la entrada del tambo de Latacunga, encontraron soldados del visitador revisando viajeros. Leonor no cambió la postura. Cuando el soldado se acercó, respondió con la voz de una española de familia honrada que tiene todo el derecho del mundo de estar exactamente donde está:'));
pages.push(d('A Quito, a encontrarme con mi tío, que es funcionario de la Audiencia. Mi padre está enfermo y necesito informarle.'));
pages.push(p('El soldado la miró. Miró los bultos del arriero. Volvió a mirar a Leonor.'));
pages.push(p('Asintió y los dejó pasar.'));
pages.push(p('Cuando estuvieron suficientemente lejos, Landázuri dijo en voz baja, sin dejar de mirar el camino:'));
pages.push(d('Buena muchacha. No parpadeó.'));
pages.push(d('Lo que cargo es más importante que yo —dijo Leonor, mirando el Cotopaxi que asomaba entre las nubes a su derecha.'));
pages.push(p('Landázuri no preguntó qué cargaba.'));
pages.push(sep());
pages.push(p('Mientras Leonor subía por el Camino Real, Diego hacía lo que los escribanos saben hacer mejor que nadie: crear confusión legal de aspecto impecable.'));
pages.push(p('Pasó el día entre la oficina del corregidor de Riobamba y los archivos de la iglesia, solicitando documentos, pidiendo aclaraciones sobre procedimientos, haciendo preguntas sobre jurisdicciones que requerían, según él, ser formalmente resueltas antes de que el visitador pudiera proceder con ninguna acusación formal. El corregidor Altamirano, que no quería que sus propios registros de obrajes fueran examinados muy de cerca, apoyó las demoras sin preguntar.'));
pages.push(p('Fray Sebastián llamó a Diego a su oficina por la tarde.'));
pages.push(d('¿Qué es esto, Diego?'));
pages.push(d('Procedimiento estándar, Fray Sebastián. La ley de la Audiencia requiere verificación de jurisdicción antes de—'));
pages.push(d('La ley —dijo el visitador, interrumpiéndolo con suavidad— es un instrumento, no un fin. Los que la usan para obstaculizar la justicia de Dios serán juzgados dos veces: una por los hombres y otra por Él.'));
pages.push(p('Diego lo miró directamente.'));
pages.push(d('Lo entiendo, Fray Sebastián. Simplemente hago mi trabajo. Si hay errores en mi procedimiento, con gusto los corrijo mañana.'));
pages.push(p('El visitador lo sostuvo la mirada tres segundos más de lo necesario.'));
pages.push(d('Mañana, entonces.'));
pages.push(p('Diego salió sabiendo que había ganado un día. Nada más que un día. Pero a veces un día es todo lo que se necesita.'));

// ── CAP 12 ──
pages.push(chapterHeading('Capítulo XII', 'Tomás y los Hombres del Valle'));
pages.push(blank(120));
pages.push(p('Tomás hizo su parte de la manera más directa: fue de fragua en fragua, de mercado en mercado, hablando con los hombres libres de color que trabajaban en la región. No con urgencia visible, sino con la naturalidad de alguien que hace su recorrido habitual y, de paso, menciona ciertas cosas.'));
pages.push(p('Mencionó que había una situación. Que era posible que en los días próximos se necesitara que ciertos testimonios pudieran ser corroborados por personas en distintos puntos del valle. Que no era nada que requiriera acción directa, solo presencia y memoria.'));
pages.push(p('Los hombres que conocía respondieron con el lenguaje comprimido de quienes viven en permanente vigilancia: asentimientos, silencios que significaban comprensión, frases cortas como "aquí estamos" y "avisa cuando."'));
pages.push(p('Era poco. Era mucho.'));
pages.push(p('En la última fragua del día, un hombre mayor, liberto como él, le preguntó:'));
pages.push(d('¿Y tú, Tomás? ¿Qué pierdes tú en todo esto?'));
pages.push(p('Tomás pensó la respuesta.'));
pages.push(d('Si lo que hace ese cura sigue, lo que pierdo es lo que tengo ahora. Que no es mucho, pero es mío.'));
pages.push(d('¿Y los otros? La muchacha puruhá, el escribano mestizo, la española. ¿Por qué te importan ellos?'));
pages.push(p('Tomás se quedó callado un rato largo.'));
pages.push(d('Porque —dijo por fin— si espero a que la cosa sea solo mi problema, va a ser demasiado tarde. Eso ya lo aprendí una vez y no lo quiero aprender de nuevo.'));
pages.push(p('El hombre asintió. No dijo nada más.'));
pages.push(p('Tomás volvió a su fragua. Martilló un poco más, no porque hubiera trabajo pendiente sino porque el metal respondía y eso lo ayudaba a pensar. Mientras golpeaba, en el ritmo que tenía más de música que de trabajo, pensó en los cantos de sus abuelos cimarrones, en la marimba de madera de chonta, en el río Chibunga donde había conocido a tres personas que no eran de su mundo pero que eran, de alguna manera que no sabía explicar, las primeras personas en mucho tiempo con quienes se sentía entero.'));
pages.push(p('Eso valía algo.'));
pages.push(p('Eso valía todo.'));

// ── CAP 13: EL DUELO ──
pages.push(chapterHeading('Capítulo XIII', 'El Duelo'));
pages.push(blank(120));
pages.push(poetic('Entre el dolor y la dignidad,'));
pages.push(poetic('existe un espacio tan delgado'));
pages.push(poetic('que solo los apus pueden pisarlo'));
pages.push(poetic('sin caer.'));
pages.push(blank(160));
pages.push(p('La conversación de Kinti con el visitador duró más de lo que había planeado.'));
pages.push(p('Sebastián era extraordinariamente bueno en lo que hacía. No solo en la intimidación —eso era lo que cualquiera podía hacer con poder y soldados— sino en algo más difícil: en hacer que la persona frente a él quisiera hablar. En crear la ilusión de que él era el único que podía entenderla verdaderamente. En usar la inteligencia de ella como un espejo que mostraba exactamente lo que él quería que ella viera.'));
pages.push(p('Kinti lo reconoció. Y lo combatió de la única manera que sabía: siendo más precisa que él.'));
pages.push(p('Pero había algo que no pudo combatir.'));
pages.push(p('Cuando la conversación llevaba dos horas largas, Sebastián preguntó de improviso:'));
pages.push(d('¿Dónde está tu hermano esta mañana?'));
pages.push(p('Kinti mantuvo la cara.'));
pages.push(d('En casa. Está enfermo, ya le dije.'));
pages.push(d('¿Y la española? La hija de Salcedo.'));
pages.push(d('No lo sé.'));
pages.push(p('Sebastián asintió suavemente, como si confirmara algo.'));
pages.push(d('¿Y los documentos del viejo tejedor de Guano?'));
pages.push(p('Kinti no respondió.'));
pages.push(p('Fue ese silencio, y no ninguna respuesta, lo que le dijo al visitador lo que necesitaba saber.'));
pages.push(p('Se puso de pie con la misma calma con que hacía todo.'));
pages.push(d('Eres una muchacha extraordinariamente inteligente —dijo—. Me hubiera gustado más tiempo para esta conversación. Pero el tiempo, como el alma, tiene sus urgencias.'));
pages.push(p('Dio una orden a los soldados que esperaban afuera. Kinti escuchó los pasos alejarse y comprendió que el tiempo que había comprado no había sido suficiente.'));
pages.push(p('Se incorporó para irse.'));
pages.push(d('No —dijo Sebastián, todavía con la voz suave—. Tú te quedas.'));
pages.push(sep());
pages.push(p('Lo que sucedió en las siguientes horas no se puede describir en detalle sin perder lo que tuvo de más importante: no fue solo violencia física, aunque la hubo, sino la lucha de dos visiones del mundo en un espacio muy pequeño.'));
pages.push(p('Sebastián no disfrutaba del dolor de la manera en que disfruta quien es simplemente cruel. Lo disfrutaba de la manera en que disfruta el cirujano que cree estar operando: con la convicción de que el sufrimiento tiene propósito, de que cada momento de agonía acerca a la persona al estado que él considera su bien supremo.'));
pages.push(p('Kinti, que había sido enseñada a conocer el dolor como parte de la vida y no como excepción —las noches en el páramo, los ayunos de iniciación, el frío del Chimborazo que enseña que el cuerpo puede más de lo que cree—, resistió de la única manera que sabía: no negando el dolor sino separándose de él. Encontrando en algún lugar detrás de sí misma un espacio donde el cuerpo dolía pero el centro no.'));
pages.push(p('Su abuela le había enseñado esa técnica. La llamaba "la casa interior": el lugar al que vas cuando el mundo exterior se vuelve inhabitable. Lo que los apus tienen y los seres humanos pueden aprender si aprenden a escuchar.'));
pages.push(p('Fue a su casa interior. Esperó.'));
pages.push(p('Sebastián, que esperaba resistencia o derrumbe y encontró algo que no reconocía, paró.'));
pages.push(d('¿No tienes nada que decirme?'));
pages.push(p('Kinti abrió los ojos. El cuarto estaba borroso pero lo veía.'));
pages.push(d('Tengo todo que decirle —respondió—. Pero no se lo voy a decir a usted.'));
pages.push(p('Fue entonces cuando él tomó la espada. No para matarla —eso hubiera sido simple— sino para obligarla a enfrentar lo que él llamaba "la elección final": la que se hace cuando el cuerpo está al límite y la voluntad es lo único que queda.'));
pages.push(p('Pero Kinti tenía su propio cuchillo. Pequeño, de obsidiana negra del Chimborazo, que llevaba siempre en la costura interior de la falda porque era lo que le había enseñado Sayri: "Nunca entres a ningún lugar sin salida."'));
pages.push(p('El duelo que siguió fue breve y violento y absolutamente desigual. Un hombre entrenado, con espada larga, en condiciones plenas. Una muchacha herida, con cuchillo corto de obsidiana, exhausta.'));
pages.push(p('Kinti sabía que no podía ganar.'));
pages.push(p('No intentó ganar.'));
pages.push(p('Intentó otra cosa.'));
pages.push(blank(160));
pages.push(poetic('No se necesita vencer para demostrar algo.'));
pages.push(poetic('A veces basta con que el otro sangre.'));
pages.push(blank(160));
pages.push(p('Sebastián la tenía acorralada contra la pared de adobe. La espada apuntaba a su garganta. La herida de su brazo izquierdo le hacía difícil sostenerse de pie.'));
pages.push(p('Su voz fue lo que él no esperaba: tranquila. No tranquila de rendición sino de algo más profundo, de algo que él reconocería más tarde sin querer reconocerlo.'));
pages.push(d('¿Usted cree que si me mata, mata algo? —preguntó.'));
pages.push(p('Él no respondió.'));
pages.push(d('Su dios sangró por los hombres. Lo sabemos todos. Lo predican en todas las iglesias de la Audiencia. ¿Por qué entonces los que sirven a ese dios nunca sangran por nadie?'));
pages.push(p('Una pausa que pesó más que el silencio del Chimborazo antes de la tormenta. Luego, mientras movilizaba los últimos recursos de un cuerpo que había llegado a su límite, con el cuchillo de obsidiana en la mano derecha —la obsidiana del Chimborazo, piedra del apu, piedra de su tierra, piedra que había existido miles de años antes de que llegara ningún conquistador—, con un movimiento que no era ataque de guerrero sino acto desesperado y deliberado de alguien que va a morir de todos modos y elige cómo, alcanzó el costado del visitador y lo hirió.'));
pages.push(p('No fue una herida profunda. Fue suficiente.'));
pages.push(p('Sebastián retrocedió. Se miró el lado. La sangre, oscura, manchaba el jubón blanco que nunca se manchaba.'));
pages.push(p('Kinti, apoyada en la pared, medio caída ya, le dijo con la voz que le quedaba:'));
pages.push(d('No me importa morir. Pero si logro hacerte sangrar, demostraré que hasta los dioses pueden sangrar. Y un dios que sangra —miró el rojo en el blanco— no es más puro que nadie. No es más limpio que nadie. No tiene derecho a decidir quién es el pecado y quién es la gracia.'));
pages.push(p('Sebastián la miró. Por primera vez en toda esta historia, su cara mostró algo que no era calma.'));
pages.push(p('Fue muy breve. Un segundo, quizás menos. Pero estuvo ahí: la grieta. El reconocimiento de algo que no había calculado. La comprensión de que frente a él había una fe que no cedía, aunque el cuerpo cediera, y que esa fe era la misma cosa que él llevaba en el pecho, solo que apuntaba hacia otro lugar.'));
pages.push(p('Luego recuperó la compostura. La miró con una expresión que era, extrañamente, casi de respeto.'));
pages.push(d('Tienes más fe que la mitad de mis feligreses —dijo—. Lástima que esté puesta en piedras y cerros.'));
pages.push(p('Llamó a los soldados.'));
pages.push(p('Kinti perdió el conocimiento antes de que llegaran.'));

// ── CAP 14 ──
pages.push(chapterHeading('Capítulo XIV', 'Lo que Llega Demasiado Tarde y lo que Llega a Tiempo'));
pages.push(blank(120));
pages.push(p('Diego llegó cuando ya era tarde para impedir nada pero no demasiado tarde para todo.'));
pages.push(p('Llegó porque Ñusta Chimbo fue a buscarlo. La intérprete lo encontró en la calle, a la tarde, y sin decir nada le hizo una seña que él entendió —porque Ñusta Chimbo nunca hacía nada sin que fuera preciso— y lo llevó a la trasera de la iglesia mayor de Riobamba.'));
pages.push(p('Kinti estaba en la sala pequeña donde la habían dejado los soldados después de que Sebastián ordenara que "descansara hasta decidir qué hacer con ella." No estaba encadenada. Estaba demasiado herida para necesitar cadenas.'));
pages.push(p('Diego se arrodilló junto a ella. Kinti abrió los ojos.'));
pages.push(d('¿Llegaron los documentos a Quito? —fue lo primero que dijo.'));
pages.push(d('No lo sé todavía.'));
pages.push(d('¿Tomás?'));
pages.push(d('Está fuera, esperando.'));
pages.push(d('¿Leonor?'));
pages.push(d('En camino. No ha enviado señal aún.'));
pages.push(p('Kinti cerró los ojos un momento.'));
pages.push(d('¿Cuánto tiempo tenemos?'));
pages.push(p('Diego miró a Ñusta Chimbo, que estaba en la puerta.'));
pages.push(d('Mañana al mediodía —dijo Ñusta Chimbo—. Tiene pensado un procedimiento formal. Acusación completa. Lo quiere público, en la plaza.'));
pages.push(p('Diego asintió y pensó. La misma mente que organizaba documentos y encontraba errores en los registros de mita organizó lo que sabía y lo que necesitaba.'));
pages.push(p('No era suficiente. Pero nunca lo era.'));
pages.push(d('Ñusta Chimbo —dijo—. ¿Cuánto tiempo llevas guardando lo que guardas?'));
pages.push(p('La intérprete lo miró.'));
pages.push(d('Ocho años.'));
pages.push(d('¿Suficiente para que el oidor de la Audiencia le dé peso?'));
pages.push(p('Silencio largo.'));
pages.push(d('Si llegara junto con lo de Bautista Quishpe —dijo Ñusta Chimbo, despacio— y con testimonios verificables... sí. Sería suficiente para suspender el proceso mientras se investiga.'));
pages.push(d('¿Pero lo suspendería?'));
pages.push(p('Ñusta Chimbo pensó en sus ocho años de documentación. En los quipus mezclados con letras. En todo lo que había callado para poder seguir siendo útil.'));
pages.push(d('Sí —dijo—. Lo suspendería.'));
pages.push(p('Diego se incorporó. Miró a Kinti.'));
pages.push(d('¿Puedes caminar?'));
pages.push(d('Puedo intentarlo.'));
pages.push(d('¿Qué quiere decir eso?'));
pages.push(d('Que lo intentaré.'));
pages.push(p('Diego sonrió brevemente. Fue la primera vez que sonrió en todo el día.'));
pages.push(d('Ñusta Chimbo, necesito salir de aquí con ella sin que nadie lo note durante tres horas.'));
pages.push(p('Ñusta Chimbo lo pensó.'));
pages.push(d('Hay una manera —dijo—. Pero después de esto, ya no puedo seguir siendo intérprete de ese hombre.'));
pages.push(d('Lo sabemos —dijo Diego.'));
pages.push(p('Ñusta Chimbo asintió con algo que podría haber sido alivio.'));
pages.push(d('Entonces sigamos.'));
pages.push(sep());
pages.push(p('Salieron por la entrada de servicio de la iglesia, disfrazados en el anonimato de la gente que va y viene con propósitos ordinarios —Ñusta Chimbo cargando un canasto de ropa como si fuera su tarea de tarde, Diego con los papeles del escribano que nadie cuestionaba, Kinti entre los dos caminando con el paso lento y rígido de alguien que podría ser simplemente vieja o cansada.'));
pages.push(p('Tomás los esperaba en las afueras del pueblo, en el cruce del camino real con el sendero al Chibunga, con dos mulas que había conseguido por medios que no explicó y cuya procedencia Diego decidió no preguntar.'));
pages.push(p('Cuando vio a Kinti, Tomás no dijo nada. La ayudó a montar. Luego le pasó la marimba de chonta que siempre llevaba al costado.'));
pages.push(d('Tenla por si necesitas hacer ruido —dijo—. Una marimba llama menos la atención que un grito.'));
pages.push(p('Kinti tomó la marimba. La sostuvo en la mano como si fuera un peso que valía la pena cargar.'));
pages.push(d('Tomás —dijo—, la canción sin nombre. ¿Ya tiene nombre?'));
pages.push(p('Él la miró.'));
pages.push(d('Creo que sí. Pero no se lo voy a decir todavía.'));
pages.push(p('Kinti sonrió. Era la primera sonrisa del día para cualquiera de los dos.'));
pages.push(p('Partieron hacia el norte, por el Camino Real, hacia Quito.'));

// ── CAP 15 ──
pages.push(chapterHeading('Capítulo XV', 'Quito'));
pages.push(blank(120));
pages.push(p('La ciudad de Quito, en noviembre de 1612, era el lugar más extraordinario que Leonor hubiera visto en su vida.'));
pages.push(p('Era todo a la vez: bella y desigual, construida sobre las ruinas del Quitu antiguo con piedra de las mismas montañas que la rodeaban, vigilada permanentemente por volcanes como si la ciudad viviera en el centro de un consejo de gigantes que podían despertar cualquier día. El Pichincha al oeste, fumando apenas. El Cotopaxi al sur, visible en los días claros. El Cayambe al norte, eterno y blanco. Y por todas partes, mezclados en las calles empedradas, quiteños, mestizos, indígenas de docenas de pueblos, españoles de todas las clases, hombres libres y no libres, frailes y comerciantes y funcionarios y artesanos, todos viviendo la misma contradicción colonial con distintos grados de conciencia sobre ella.'));
pages.push(p('El arriero Landázuri la dejó en la posada de la Merced, en el centro de la ciudad, y le indicó que la Real Audiencia tenía sus oficinas en el palacio frente a la plaza mayor y que los oidores recibían en las mañanas.'));
pages.push(p('Leonor llegó al día siguiente, antes del mediodía.'));
pages.push(p('Rodrigo de Esquivel era un hombre de cincuenta y dos años con cara de haber sobrevivido a varias administraciones y la expresión característica de los funcionarios coloniales que lo han hecho por una mezcla de cautela y de la fe en que el sistema, si se lo empuja de la manera correcta, puede producir resultados distintos a los que produce sin ser empujado.'));
pages.push(p('Leonor le presentó los documentos de Bautista Quishpe. Los dejó sobre la mesa. No dijo nada mientras él los revisaba.'));
pages.push(p('Esquivel leyó durante veinticinco minutos. Su expresión no cambió visiblemente, pero sus manos, que al principio tamborileaban sobre la mesa, dejaron de hacerlo.'));
pages.push(d('¿Cómo llegaron estos documentos a sus manos, señorita Salcedo?'));
pages.push(d('Por canales que prefiero no revelar hasta saber si van a recibir la atención que merecen.'));
pages.push(d('¿Tiene más fuentes además de los mencionados aquí?'));
pages.push(d('Sí. Una segunda fuente con ocho años de documentación independiente que corrobora los hechos aquí registrados.'));
pages.push(p('El oidor la miró con los ojos entornados del hombre que calcula consecuencias.'));
pages.push(d('¿Sabe que cuestionar los procedimientos de un visitador inquisitorial tiene consecuencias impredecibles para quien lo hace?'));
pages.push(d('Lo sé perfectamente. Hágalo de todas formas.'));
pages.push(p('Esquivel juntó los papeles. Luego dijo:'));
pages.push(d('Necesito la segunda fuente. Y tiempo.'));
pages.push(d('¿Cuánto tiempo?'));
pages.push(d('Si la segunda fuente es sólida: para emitir una orden de suspensión de los procedimientos mientras se investiga, dos semanas.'));
pages.push(p('Leonor calculó. Dos semanas era mucho tiempo en el valle de Riobamba. Pero era algo.'));
pages.push(d('¿Y mientras tanto?'));
pages.push(d('Mientras tanto —dijo Esquivel— les recomiendo que las personas directamente amenazadas se encuentren fuera del alcance inmediato de ese visitador.'));
pages.push(p('Leonor asintió. Se puso de pie.'));
pages.push(d('Una última cosa —dijo Esquivel, antes de que llegara a la puerta—. ¿Por qué hace esto? Usted no tiene nada que ganar.'));
pages.push(p('Leonor pensó en el cóndor de piedra volcánica partido en dos. En la anciana del mercado de Riobamba. En Diego leyéndole la frase de la abuela de Kinti bajo la lluvia serrana. En Tomás tocando la marimba al borde del Chibunga. En Kinti haciendo preguntas que eran también respuestas.'));
pages.push(d('Porque llegué a estas tierras buscando algo —dijo— y encontré algo diferente. Y me parece que lo diferente vale más que lo que buscaba.'));
pages.push(p('Esquivel la miró un momento.'));
pages.push(d('Vuelva en tres días con la segunda fuente.'));
pages.push(p('Leonor salió a la plaza mayor de Quito. El sol de la ciudad equinoccial le golpeó la cara con esa claridad especial que tiene la luz a tres mil metros de altura, más nítida, más directa, como si el aire delgado no pudiera esconder nada.'));
pages.push(p('Pensó: ahora hay que avisar a los otros.'));
pages.push(p('Luego pensó: primero, comer. El mundo se salva mejor con el estómago lleno.'));

// ═══════════════════════════════════════════
// ACTO IV: LAS CENIZAS Y LAS SEMILLAS
// ═══════════════════════════════════════════
pages.push(actDivider('Acto IV — Las Cenizas y las Semillas'));

// ── CAP 16 ──
pages.push(chapterHeading('Capítulo XVI', 'La Fuga'));
pages.push(blank(120));
pages.push(p('El Camino Real entre Riobamba y Quito tomaba cuatro días a buen paso. A mula, con una persona herida, tomaba algo más.'));
pages.push(p('Diego, Kinti, Tomás y Ñusta Chimbo salieron una noche y caminaron la primera parte en silencio, con ese silencio de la gente que se concentra en lo inmediato porque lo inmediato es suficiente para ocuparlo todo.'));
pages.push(p('Kinti tenía fiebre para el final del primer día. Ñusta Chimbo sacó de su bolsa un pequeño paquete de hierbas serranas —valeriana de páramo, matico, llantén— y preparó una infusión con agua de un arroyo de montaña. Diego la miró sorprendido.'));
pages.push(d('¿Desde cuándo llevas eso?'));
pages.push(d('Desde siempre —dijo Ñusta Chimbo—. Una intérprete aprende de todo o no sobrevive.'));
pages.push(p('Kinti tomó la infusión sin quejarse, con los ojos entornados de quien está manteniéndose en pie por pura voluntad.'));
pages.push(p('Esa noche, mientras los otros dormían por turnos y Tomás hacía guardia mirando el páramo bajo las estrellas del callejón interandino, Diego se sentó junto a Kinti y le leyó en voz baja, a la luz de una vela que protegían del viento del páramo con las manos, las cosas que había escrito en su cuaderno. No los registros de injusticias —eso podía esperar— sino las otras páginas: las frases, los pensamientos, los fragmentos de conversaciones. La canción de los apus. La luna que sale igual.'));
pages.push(p('Kinti escuchó con los ojos cerrados.'));
pages.push(d('¿Por qué me lees eso? —preguntó cuando paró.'));
pages.push(d('Para que sepas que lo guardé. Que no se va a perder.'));
pages.push(p('Pausa. Afuera, el viento del páramo pasaba sobre la paja con ese sonido que parece una conversación que no termina.'));
pages.push(d('Las palabras que escribiste sobre mí... ¿cuándo las escribiste?'));
pages.push(d('Desde el principio.'));
pages.push(p('Kinti abrió los ojos. Lo miró en la luz de la vela.'));
pages.push(d('¿Y qué dice sobre mí la primera entrada?'));
pages.push(p('Diego buscó la página. Leyó:'));
pages.push(p('"Muchacha junto al Chibunga. Hace preguntas que son respuestas. Tiene una cicatriz en la muñeca y no la esconde. Eso es lo más valiente que he visto en mucho tiempo."'));
pages.push(p('Silencio de páramo.'));
pages.push(p('Kinti extendió la mano, despacio. Diego la tomó. No dijeron nada más.'));
pages.push(p('Afuera, Tomás tocaba la marimba en voz muy baja. La canción sin nombre.'));
pages.push(p('Ñusta Chimbo, que fingía dormir pero no dormía, escuchó el silencio entre los dos jóvenes y pensó en todas las cosas que no se dicen y son las más reales. Pensó en cómo el mundo colonial con toda su maquinaria de separación y clasificación y raza y pecado nunca había logrado impedir que las personas se reconocieran entre sí cuando el momento era el correcto.'));
pages.push(p('Pensó: esto también lo voy a documentar.'));
pages.push(sep());
pages.push(p('Sebastián de la Vera descubrió la fuga al amanecer. No reaccionó con rabia. Se sentó ante su mesa, se apretó con cuidado el costado donde la herida de Kinti seguía doliendo, y pensó.'));
pages.push(p('La muchacha puruhá había dicho que los dioses pueden sangrar. Que un dios que sangra no es más puro que nadie.'));
pages.push(p('No porque la encontrara verdadera —la encontraba herética— sino porque había algo en la manera en que fue dicha, desde la posición más débil imaginable, con un cuchillo de obsidiana del Chimborazo y el cuerpo al límite, que tenía una calidad que él no podía nombrar fácilmente.'));
pages.push(p('Fe, pensó. Eso era. Era fe. De una clase diferente a la suya, dirigida a un apu que él consideraba piedra inerte, pero era lo mismo en su estructura: la convicción que no cede aunque el cuerpo ceda.'));
pages.push(p('Llamó a sus soldados. Ordenó persecución. Lo hizo con eficiencia y sin emoción visible.'));
pages.push(p('Pero la mano con que firmó la orden le temblaba levemente. Solo un poco. Lo suficiente para que él mismo lo notara.'));

// ── CAP 17 ──
pages.push(chapterHeading('Capítulo XVII', 'La Llegada'));
pages.push(blank(120));
pages.push(p('Llegaron a Quito en el cuarto día, exhaustos y cubiertos con el polvo del Camino Real y con Kinti todavía con fiebre pero de pie.'));
pages.push(p('Leonor los esperaba. No en la posada, sino en el punto donde el Camino Real entraba a la ciudad por el sur, porque había calculado cuándo podían llegar y había estado yendo cada mañana y cada tarde. Cuando los vio aparecer —Diego a pie, Tomás guiando las mulas, Ñusta Chimbo con su bolsa de hierbas, Kinti montada y muy pálida— bajó corriendo y fue al encuentro de Kinti primero.'));
pages.push(d('¿Qué te hicieron? —preguntó, tomándole la cara.'));
pages.push(d('Lo que yo le demostré que podía hacer —respondió Kinti—. Lo herí.'));
pages.push(p('Leonor soltó una carcajada que tenía más de llanto que de risa. Luego la abrazó con cuidado.'));
pages.push(p('Era el primer abrazo entre ellas. No fue torpe.'));
pages.push(p('Diego y Leonor se miraron por encima del abrazo. Leonor asintió: los documentos habían llegado. El oidor los había recibido. Había movimiento.'));
pages.push(p('Diego sacó el cuaderno. Escribió una sola línea.'));
pages.push(p('"Llegamos."'));
pages.push(p('Tomás, que había estado mirando la ciudad de Quito desde el camino con la cara de alguien que ve algo que no esperaba ver —los volcanes, las iglesias coloniales construidas sobre tierra sagrada, la mezcla de todo—, preguntó en voz baja:'));
pages.push(d('¿Hay un río aquí?'));
pages.push(d('Hay el Machángara —dijo Leonor—. Y el Monjas. No son exactamente el Chibunga.'));
pages.push(d('Sirven.'));
pages.push(sep());
pages.push(p('Las dos semanas que siguieron fueron de espera activa: la peor clase de espera.'));
pages.push(p('Ñusta Chimbo entregó sus registros al oidor Esquivel. Este los analizó con la meticulosidad de un hombre que sabe que lo que tiene en las manos puede hundir a mucha gente o no hundir a nadie, dependiendo de cómo se mueva.'));
pages.push(p('Los cuatro vivieron en la posada de la Merced, en dos cuartos pequeños con vista a los volcanes, y esperaron.'));
pages.push(p('Kinti se recuperó de la fiebre en cinco días. Se recuperó de las heridas en doce. Se recuperó de otras cosas más lentamente, en un tiempo que nadie podía calcular pero que ella no pretendía acelerar.'));
pages.push(p('Diego estuvo con ella durante la recuperación. Le leía. Le contaba historias de su padre quiteño que había conocido solo por carta. Le preguntaba por la abuela que enseñaba a escuchar al Chimborazo. Aprendía.'));
pages.push(p('Tomás encontró a otros músicos en Quito —había más de los que imaginaba, de todos los orígenes, en esa ciudad rodeada de volcanes— y tocó con ellos en la plaza de San Francisco un día que había mercado. Leonor lo escuchó desde el borde y pensó que era la cosa más hermosa que había escuchado desde que dejó Castilla.'));
pages.push(p('Se lo dijo después.'));
pages.push(d('¿Y qué era? —preguntó él.'));
pages.push(d('No lo sé exactamente. Una mezcla de todo.'));
pages.push(p('Tomás asintió.'));
pages.push(d('Le puse nombre —dijo—. Mientras tocaba aquí, con el Pichincha encima y toda esta ciudad. Se llama "La Raza del Pecado."'));
pages.push(p('Leonor lo miró.'));
pages.push(d('Qué nombre tan raro para una canción bonita.'));
pages.push(d('Es lo que somos —dijo Tomás—. Una mezcla de todo lo que el mundo dice que no debería mezclarse. Y suena bonito igual. O por eso mismo.'));

// ── CAP 18 ──
pages.push(chapterHeading('Capítulo XVIII', 'La Decisión del Oidor'));
pages.push(blank(120));
pages.push(p('Rodrigo de Esquivel convocó a Leonor y Ñusta Chimbo a su despacho en la Real Audiencia el decimocuarto día.'));
pages.push(p('Estaba sentado a su mesa con los papeles ordenados y la expresión de alguien que ha tomado una decisión incómoda y ha decidido convivir con ella porque es la correcta.'));
pages.push(d('He revisado todo lo que me presentaron —dijo—. Los registros del señor Quishpe son verificables en cada detalle que pude comprobar. Los de la señora Ñusta Chimbo son extensos y, lo más importante, coinciden con información independiente que la Audiencia tenía sobre irregularidades en los obrajes de Riobamba.'));
pages.push(p('Pausa.'));
pages.push(d('Voy a emitir una orden de suspensión de los procedimientos de Fray Sebastián de la Vera en el corregimiento de Riobamba, sujeto a investigación formal. Eso no lo condena. Significa que mientras se investiga, no puede proceder con acusaciones formales nuevas.'));
pages.push(p('Ñusta Chimbo preguntó:'));
pages.push(d('¿Y las personas directamente amenazadas?'));
pages.push(d('Las que se encuentren fuera de su jurisdicción inmediata y sin cargos formales registrados están en posición de permanencia legal. Si no están en el valle de Riobamba, no puede actuar sobre ellas mientras dure la investigación.'));
pages.push(p('Leonor procesó esto.'));
pages.push(d('¿Cuánto dura la investigación?'));
pages.push(d('En el mejor de los casos, seis meses. En el peor, indefinido. La Audiencia tiene sus tiempos.'));
pages.push(d('¿Y el corregidor Altamirano? ¿Los obrajes?'));
pages.push(d('Eso es otro proceso. Más largo. Con menos garantías. Pero empieza aquí también.'));
pages.push(p('Esquivel juntó sus papeles.'));
pages.push(d('Lo que han hecho —dijo, con algo diferente en la voz— no es pequeño. Sé que no parece suficiente. Sé que el sistema que denuncian va a seguir funcionando de maneras que ningún documento puede detener completamente. Pero hay registro ahora. Hay constancia. Y la constancia, con el tiempo, es el primer paso de lo que viene después.'));
pages.push(p('Ñusta Chimbo asintió. Era lo que ella había creído durante ocho años.'));
pages.push(p('Leonor pensó en el viejo Bautista Quishpe diciendo: el mundo no cambia si nadie intenta nada.'));
pages.push(d('Necesitaremos saber qué pasa con el proceso. Aunque estemos lejos.'));
pages.push(d('Dejen sus datos en el registro de la Audiencia.'));
pages.push(p('Salieron a la plaza mayor de Quito.'));
pages.push(p('Leonor miró el Pichincha. Era el mismo cielo del callejón interandino que el de Riobamba, pero se sentía diferente. O ella era diferente. Las dos cosas, probablemente.'));

// ── CAP 19 ──
pages.push(chapterHeading('Capítulo XIX', 'Lo que Viene Después del Fuego'));
pages.push(blank(120));
pages.push(p('La tarde que el mensajero llegó con la notificación de suspensión fue la primera vez en muchos días que los cuatro se sentaron juntos sin la urgencia de planear nada.'));
pages.push(p('Estaban en el patio de la posada de la Merced, bajo un corredor de arcadas coloniales desde donde se veía el Pichincha al fondo, con esa presencia constante e indiferente de los volcanes que viven más tiempo que cualquier sistema que los hombres construyan a sus pies. Tomás tenía la marimba. Diego tenía el cuaderno. Leonor tenía un vaso de chicha de jora que había aprendido a tomar sin hacer gestos. Kinti tenía las manos en el regazo, quietas, la cicatriz de la muñeca visible a la luz de la tarde.'));
pages.push(p('La notificación decía, en el castellano burocrático de la Real Audiencia de Quito: "Se suspenden los procedimientos del visitador inquisitorial Fray Sebastián de la Vera en el corregimiento de Riobamba hasta nueva resolución de esta Audiencia, sujeto a investigación de las irregularidades denunciadas."'));
pages.push(p('No era victoria. No era justicia. Era un paréntesis.'));
pages.push(p('Pero era algo.'));
pages.push(p('Tomás tocó un fragmento de la canción que ya tenía nombre. Sonó diferente en Quito que en el Chibunga: más llena, más compleja, como si la ciudad de los volcanes le añadiera algo que el río serrano de Riobamba no tenía.'));
pages.push(p('Diego escribió en su cuaderno: "Hoy el sistema parpadeó. No cedió. Parpadeó. Es suficiente por ahora. Hay que aprender a reconocer los parpadeos y no confundirlos con victorias, pero tampoco ignorarlos."'));
pages.push(p('Leonor le preguntó a Kinti:'));
pages.push(d('¿Qué vas a hacer ahora?'));
pages.push(p('Kinti pensó. La pregunta era enorme.'));
pages.push(d('Volver —dijo—. Cuando sea seguro. Y mientras tanto, aprender todo lo que pueda aprender aquí. Quito tiene cosas que Riobamba no tiene.'));
pages.push(d('¿Aprender qué?'));
pages.push(d('Cómo funciona el sistema desde adentro. Ñusta Chimbo me enseñó algo importante: la persona que entiende dos mundos tiene más poder que la que solo entiende uno. Yo quiero entender más mundos todavía.'));
pages.push(p('Diego la miró.'));
pages.push(d('¿Y si ese conocimiento te cambia? ¿Si cuando vuelvas ya no eres la misma?'));
pages.push(p('Kinti lo miró con esa calma suya que no era indiferencia sino profundidad.'));
pages.push(d('Nadie vuelve siendo el mismo —dijo—. La pregunta no es si cambias. La pregunta es si cuando cambias, sigues siendo tuyo o eres de alguien más.'));
pages.push(p('Tomás dijo, sin dejar de tocar:'));
pages.push(d('Yo no tengo adónde volver en el sentido que ustedes entienden. La costa esmeraldeña es mi tierra pero también es el lugar de mis abuelos, no el mío. Así que voy a quedarme donde haya hierro para trabajar y río donde tocar. Que en estos Andes hay de los dos.'));
pages.push(p('Leonor dijo:'));
pages.push(d('Yo tengo que volver a mi padre. Explicarle que me fui sin permiso y que lo haría de nuevo y que espero que me perdone aunque yo no le pida perdón. Y después de eso... no lo sé. Castilla se me hace pequeña ahora. Estas tierras son demasiado grandes para ignorarlas.'));
pages.push(p('Diego cerró el cuaderno.'));
pages.push(d('Yo voy a seguir escribiendo. En castellano y en quichua a medias y en lo que vaya aprendiendo. Voy a seguir guardando lo que la gente no puede decir en voz alta. Es lo único que sé hacer bien y me parece que es suficiente para una vida.'));
pages.push(p('El Pichincha estaba despejado. La tarde quiteña tenía esa luz dorada y un poco triste que tienen las tardes en las ciudades a gran altura, como si el sol se despidiera cada día de una manera que sabe que no va a olvidarse.'));
pages.push(p('Nadie dijo nada más por un rato.'));
pages.push(p('Era uno de esos silencios que no necesitan llenarse.'));

// ── CAP 20 – EPÍLOGO ──
pages.push(chapterHeading('Capítulo XX', 'Epílogo: Lo que Quedó'));
pages.push(blank(120));
pages.push(p('Lo que quedó no fue lo que ninguno de los cuatro hubiera descrito como victoria.'));
pages.push(p('Fray Sebastián de la Vera fue investigado durante ocho meses por la Real Audiencia de Quito. Al final del proceso, fue trasladado a la provincia de Loja y sus procedimientos en el corregimiento de Riobamba fueron declarados "irregulares en su método, aunque correctos en su intención." Era la clase de sentencia que no satisface a nadie: demasiado suave para constituir justicia, demasiado específica para ser ignorada completamente.'));
pages.push(p('No fue suficiente. Los cuatro lo sabían. Pero el tejedor del ayllu de Licto recuperó parte de sus bienes confiscados. El joven de los sueños salió del convento franciscano de Riobamba. El herbolario desterrado pudo volver al valle.'));
pages.push(p('Bautista Quishpe recibió una carta oficial que confirmaba que sus documentos habían sido recibidos y tenidos en cuenta. La leyó tres veces. Luego la dobló con cuidado y la puso junto a sus otros registros. Era, según dijo después a quien quiso escucharlo, la primera carta oficial que le llegaba en sesenta y cinco años de vida que no le quitaba algo.'));
pages.push(sep());
pages.push(p('Diego se quedó en Quito durante un año. Estudió leyes con un abogado de la Audiencia que tenía la costumbre inconveniente de tomar exámenes sin aviso. Llenó cuatro cuadernos. Aprendió que el sistema podía ser, en manos de quienes lo entendían desde adentro, algo diferente a lo que era en manos de quienes lo ignoraban. No mejor, necesariamente. Pero diferente, y la diferencia a veces importaba.'));
pages.push(p('Volvió al valle de Riobamba el año siguiente. Los cuadernos iban con él. También Kinti, que había pasado el año aprendiendo en Quito todo lo que podía.'));
pages.push(p('No estaban juntos de la manera en que lo estarían en una novela menos complicada. Estaban juntos de la manera en que se están dos personas que se reconocen pero que tienen trabajos separados que hacer, y que han decidido que esos trabajos son más importantes que la comodidad, y que al mismo tiempo la presencia del otro hace ese trabajo más soportable y más lleno de sentido.'));
pages.push(p('Era suficiente. Era mucho.'));
pages.push(sep());
pages.push(p('Tomás se quedó en Quito. Encontró trabajo en una herrería del barrio de San Marcos, donde convivían artesanos de distintos orígenes. Construyó una pequeña reputación como músico —no famoso, no documentado en ningún registro oficial, sino conocido entre quienes conocen estas cosas: el hombre de la marimba que toca la mezcla de todo, que suena como si el mundo fuera posible.'));
pages.push(p('La canción que llamó "La Raza del Pecado" nunca se escribió en papel, porque Tomás nunca aprendió notación musical y porque, decía, la canción cambiaba cada vez que la tocaba según quién estaba escuchando y dónde estaban. Se escuchó en Quito, en Riobamba, en los mercados del callejón interandino, en la costa esmeraldeña cuando él bajó una vez a ver los colores de su infancia.'));
pages.push(p('Ninguno de los que la escuchó supo nunca cómo se llamaba.'));
pages.push(sep());
pages.push(p('Leonor volvió a su padre. La conversación fue tan difícil como esperaba y terminó mejor de lo que temía. Su padre era más adaptable de lo que parecía, o simplemente era un padre que quería a su hija más de lo que la quería obediente.'));
pages.push(p('Se quedó en la Audiencia de Quito. No en Riobamba —allí era demasiado conocida—, sino en Quito, donde consiguió trabajo como traductora de documentos legales, combinando el castellano de su educación con el quichua que había aprendido de oídas y el oído que siempre tuvo para las palabras que los demás no escuchan.'));
pages.push(p('Escribía cartas a Diego. Diego le respondía. Las cartas eran largas y llenas de cosas que no decían directamente, que es la marca de las cartas entre personas que tienen mucho que decirse pero también mucho que hacer.'));
pages.push(p('Nunca se preguntaron si eso era amor. Simplemente era lo que era, y era suficiente.'));
pages.push(sep());
pages.push(p('Ñusta Chimbo dejó de ser intérprete.'));
pages.push(p('Fue la primera vez en quince años que dejaba de hacer la única cosa que había hecho. Los primeros días fueron extraños, como cuando se deja de cargar un peso que se ha llevado tanto tiempo que el cuerpo ya no sabe cómo estar sin él.'));
pages.push(p('Luego empezó a enseñar. Había niños en el barrio quiteño donde vivía —mestizos, hijos de indígenas con acceso marginal a la educación, hijos de hombres libres que querían más para sus hijos— que querían aprender a leer y escribir y que no tenían acceso a las escuelas de los frailes.'));
pages.push(p('Ñusta Chimbo les enseñó en su sistema: los quipus de nudos mezclados con letras latinas, el quichua mezclado con el castellano, la escritura de los que no caben en ninguno de los sistemas existentes y por lo tanto tienen que inventar el suyo.'));
pages.push(p('Sus ocho años de documentación fueron entregados, en copia, a un archivero de la Audiencia. No desaparecieron. No cambiaron el mundo de forma inmediata. Pero existieron.'));
pages.push(p('Lo mínimo, a veces, es lo que dura más.'));
pages.push(sep());
pages.push(p('Y Sebastián de la Vera.'));
pages.push(p('Fue trasladado a Loja con menos influencia y menos alcance. Siguió predicando la Raza del Pecado, el dolor como purificación, la fe sin grietas.'));
pages.push(p('Pero había algo que le quedó de aquella tarde en Riobamba que nunca pudo resolver del todo: la imagen de una muchacha puruhá, herida, con un cuchillo de obsidiana del Chimborazo en la mano, diciéndole que los dioses también pueden sangrar. Diciéndoselo con la misma calidad que él reconocía en los mártires de su propia tradición: esa fe que no cede aunque el cuerpo ceda.'));
pages.push(p('No cambió. Los hombres como Sebastián de la Vera no cambian de una herida y una frase.'));
pages.push(p('Pero algo en él guardó eso. Sin saber para qué.'));
pages.push(p('A veces la grieta en el espejo es el principio.'));
pages.push(p('Y los cerros —el Chimborazo, el Cotopaxi, el Pichincha, el Cayambe— siguieron ahí, como siempre.'));
pages.push(p('Indiferentes a los sistemas. Presentes para quien supiera escuchar.'));
pages.push(p('Eso era suficiente.'));

pages.push(blank(480));
pages.push(sep());
pages.push(blank(240));
pages.push(new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { before: 240, after: 240 },
  children: [new TextRun({ text: 'FIN', bold: true, size: 32, font: 'Georgia', allCaps: true, color: '2C1810' })],
}));
pages.push(blank(480));

// ── NOTA DEL AUTOR ──
pages.push(new Paragraph({ children: [new PageBreak()] }));
pages.push(blank(360));
pages.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 240 },
  children: [new TextRun({ text: 'NOTA DEL AUTOR', bold: true, size: 26, font: 'Georgia', color: '2C1810' })] }));

const notas = [
  'Esta historia es ficción ambientada en un período histórico real. Los personajes son inventados, aunque los sistemas que enfrentan —la Visitación inquisitorial, los obrajes, la mita forzada, la clasificación racial colonial— existieron en la Audiencia de Quito con toda su brutalidad documentada.',
  'Los obrajes de Riobamba y el sistema de mita fueron, durante los siglos XVI y XVII, uno de los mecanismos de explotación más violentos del mundo colonial andino. Las condiciones de trabajo en estos talleres textiles causaron la muerte de miles de indígenas. Hay registros históricos reales de personas que intentaron documentar estos abusos y llevarlos ante la Real Audiencia de Quito —con resultados desiguales, como suele ocurrir cuando el sistema juzga sus propios crímenes.',
  'Los cimarrones de Esmeraldas son un hecho histórico notable: en 1553, un barco negrero naufragó en las costas de lo que hoy es la provincia de Esmeraldas, Ecuador. Los sobrevivientes se establecieron en la selva costera y crearon comunidades libres, mezclándose con las poblaciones indígenas locales. Esta comunidad resistió la dominación colonial durante décadas. Es una de las historias de resistencia y libertad más notables de toda América Latina.',
  'El sistema de quipus —la escritura de nudos quechua— es real y fue utilizado por culturas andinas durante siglos. El sistema híbrido de Ñusta Chimbo, que mezcla quipus con letras latinas, es ficticio, pero inspirado en los escribanos indígenas y mestizos que realmente existieron y crearon documentos propios en el período colonial temprano.',
  'El concepto de "limpieza de sangre" y sus derivados fue una ideología real que ordenó el mundo colonial iberoamericano y cuyas consecuencias se extienden, transformadas pero presentes, hasta nuestros días en Ecuador y en toda América Latina. Reconocerlo no es revivir viejas heridas: es entender de dónde venimos para poder decidir, con los ojos abiertos, a dónde vamos.',
];
for (const nota of notas) {
  pages.push(new Paragraph({ spacing: { before: 0, after: 200, line: 360, lineRule: 'auto' }, indent: { left: 720, right: 720 }, alignment: AlignmentType.JUSTIFIED,
    children: [new TextRun({ text: nota, size: 22, font: 'Georgia', color: '333333' })] }));
}
pages.push(blank(2880));

// ═══════════════════════════════════════════
// BUILD DOCUMENT
// ═══════════════════════════════════════════
const doc = new Document({
  styles: {
    default: { document: { run: { font: 'Georgia', size: 24 } } },
    paragraphStyles: [{
      id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
      run: { size: 34, bold: true, font: 'Georgia', color: '2C1810' },
      paragraph: { spacing: { before: 600, after: 200 }, outlineLevel: 0 },
    }],
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
      },
    },
    children: pages,
  }],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('/home/claude/la_raza_del_pecado_ecuador.docx', buffer);
  console.log('Listo! Archivo generado.');
});
