const {
  Document, Packer, Paragraph, TextRun, AlignmentType,
  HeadingLevel, PageBreak, BorderStyle
} = require('/home/claude/.npm-global/lib/node_modules/docx');
const fs = require('fs');

// ── HELPERS ──
function titlePage(text) {
  return new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 480, after: 480 },
    children: [new TextRun({ text, bold: true, size: 56, font: 'Georgia', color: '2C1810' })] });
}
function subtitle(text) {
  return new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 160, after: 160 },
    children: [new TextRun({ text, bold: true, size: 30, font: 'Georgia', italics: true, color: '5C3A1E' })] });
}
function authorLine(text) {
  return new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 480, after: 80 },
    children: [new TextRun({ text, size: 26, font: 'Georgia', color: '3A3A3A' })] });
}
function epigraph(text, attr) {
  const children = [new TextRun({ text, italics: true, size: 22, font: 'Georgia', color: '555555' })];
  if (attr) { children.push(new TextRun({ break: 1 })); children.push(new TextRun({ text: `— ${attr}`, italics: false, size: 20, font: 'Georgia', color: '777777' })); }
  return new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 240, after: 240 }, indent: { left: 1440, right: 1440 }, children });
}
function chapterHeading(number, name) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER,
    spacing: { before: 600, after: 200 }, pageBreakBefore: true,
    children: [
      new TextRun({ text: number, bold: true, size: 28, font: 'Georgia', allCaps: true, color: '2C1810' }),
      new TextRun({ break: 1 }),
      new TextRun({ text: name, bold: true, size: 34, font: 'Georgia', color: '2C1810' }),
    ] });
}
function actDivider(text) {
  return new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 480, after: 480 },
    border: { top: { style: BorderStyle.SINGLE, size: 6, color: '8B4513', space: 10 }, bottom: { style: BorderStyle.SINGLE, size: 6, color: '8B4513', space: 10 } },
    children: [new TextRun({ text, bold: true, size: 28, font: 'Georgia', allCaps: true, color: '8B4513' })] });
}
function sectionTitle(text) {
  return new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 360, after: 180 },
    children: [new TextRun({ text, bold: true, italics: true, size: 26, font: 'Georgia', color: '5C3A1E' })] });
}
function p(text, opts = {}) {
  return new Paragraph({ spacing: { before: 0, after: 160, line: 360, lineRule: 'auto' },
    indent: { firstLine: 720 }, alignment: AlignmentType.JUSTIFIED,
    children: [new TextRun({ text, size: 24, font: 'Georgia', color: opts.color || '1A1A1A', italics: opts.italics || false, bold: opts.bold || false })] });
}
function poetic(text) {
  return new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 80, after: 80 },
    children: [new TextRun({ text, italics: true, size: 23, font: 'Georgia', color: '4A2C0A' })] });
}
function d(text) {
  return new Paragraph({ spacing: { before: 0, after: 160, line: 360, lineRule: 'auto' },
    indent: { firstLine: 720 }, alignment: AlignmentType.JUSTIFIED,
    children: [new TextRun({ text: `—${text}`, size: 24, font: 'Georgia', color: '1A1A1A' })] });
}
function blank(size = 120) { return new Paragraph({ spacing: { before: size, after: 0 }, children: [new TextRun('')] }); }
function sep() {
  return new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 240, after: 240 },
    children: [new TextRun({ text: '✦ ✦ ✦', size: 22, font: 'Georgia', color: '8B4513' })] });
}
function charName(name) {
  return new Paragraph({ spacing: { before: 200, after: 60 }, indent: { left: 360 },
    children: [new TextRun({ text: name, bold: true, size: 24, font: 'Georgia', color: '5C3A1E' })] });
}
function charDesc(text) {
  return new Paragraph({ spacing: { before: 0, after: 160 }, indent: { left: 360, right: 360 }, alignment: AlignmentType.JUSTIFIED,
    children: [new TextRun({ text, size: 22, font: 'Georgia', color: '333333' })] });
}
function sectionLabel(text) {
  return new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 240 },
    children: [new TextRun({ text, bold: true, size: 28, font: 'Georgia', color: '2C1810' })] });
}

const pages = [];

// ── PORTADA ──
pages.push(blank(2880));
pages.push(titlePage('LA RAZA DEL PECADO'));
pages.push(blank(240));
pages.push(subtitle('Una novela de la Audiencia de Quito'));
pages.push(blank(1440));
pages.push(authorLine('Novela histórica juvenil'));
pages.push(blank(480));
pages.push(epigraph('"El pecado no tiene color,\npero los hombres sí le asignaron uno."', ''));
pages.push(blank(2880));

// ── EPÍGRAFES ──
pages.push(new Paragraph({ children: [new PageBreak()] }));
pages.push(blank(720));
pages.push(epigraph('"Ama killa, ama llulla, ama shua.\nNo seas ocioso, no seas mentiroso, no seas ladrón.\nLa ley quechua que sobrevivió a todos los imperios."', ''));
pages.push(blank(480));
pages.push(epigraph('"No hay vencedor que no lleve dentro\nla semilla de su propia derrota."', 'Proverbio andino'));
pages.push(blank(480));
pages.push(epigraph('"La sangre mezclada no contamina la tierra;\nla contamina el odio que se le vierte encima."', ''));
pages.push(blank(2880));

// ── PERSONAJES ──
pages.push(new Paragraph({ children: [new PageBreak()] }));
pages.push(blank(360));
pages.push(sectionLabel('PERSONAJES PRINCIPALES'));

pages.push(charName('KINTI'));
pages.push(charDesc('Joven indígena puruhá de diecisiete años, nacida en las faldas del Chimborazo, cerca del pueblo de Riobamba. Hija de un yachak —guardián del saber antiguo— y una tejedora de ikat. Lleva en la muñeca izquierda una cicatriz con forma de serpiente: la huella de un ritual de paso que su abuela realizó cuando Kinti tenía ocho años y soñó por primera vez con el volcán hablando. "Nació para atravesar mundos", decía la abuela. Kinti nunca estuvo muy segura de qué significaba eso, hasta que el mundo empezó a exigirle exactamente eso.'));

pages.push(charName('DIEGO QUISPE DE LUNA'));
pages.push(charDesc('Joven de veinte años, hijo de española y de un mitimae quiteño —funcionario indígena del sistema tributario colonial—. Trabaja como escribano para el corregidor de Riobamba pero guarda en secreto un cuaderno donde registra lo que no puede denunciar en voz alta: los abusos del sistema de mita en los obrajes, los tributos cobrados en doble, los nombres de los muertos que los registros oficiales no reconocen. Vive entre dos mundos sin pertenecer del todo a ninguno; lo cual, ha decidido, no es una tragedia sino una posición estratégica.'));

pages.push(charName('TOMÁS DE ESMERALDAS'));
pages.push(charDesc('Hombre libre de veintidós años, descendiente de los cimarrones que se establecieron en la costa esmeraldeña tras el naufragio de un barco negrero en 1553. Llegó a la sierra siguiendo el trabajo del hierro, que es lo que sabe hacer mejor. Herrero de oficio, músico de vocación. Toca una marimba pequeña que construyó él mismo con madera de chonta y que lleva a cuestas como si fuera parte de su cuerpo. Su risa disimula cicatrices que nadie ve, y su silencio habla más fuerte que sus palabras.'));

pages.push(charName('LEONOR DE SALCEDO'));
pages.push(charDesc('Española de diecinueve años, hija menor de un hidalgo de Cuenca arruinado que llegó a las tierras de la Audiencia de Quito buscando fortuna en los obrajes. Leonor llegó con él buscando, aunque no lo sabía todavía, algo que en Castilla nadie le había enseñado a buscar: preguntas. Más valiente de lo que su nombre sugiere. Aprendió quichua de oídas, porque nadie en su familia consideró que valiera la pena enseñárselo formalmente, y por eso lo aprendió mejor que todos ellos.'));

pages.push(blank(240));
pages.push(sectionLabel('ANTAGONISTAS'));

pages.push(charName('FRAY SEBASTIÁN DE LA VERA'));
pages.push(charDesc('Visitador inquisitorial de treinta y ocho años, enviado desde Lima a la Audiencia de Quito para "limpiar la idolatría que florece como hierba mala entre las piedras de las iglesias construidas sobre huacas." Apariencia serena, casi sagrada: cabello claro que cae hasta los hombros, ojos de un verde extraño que recuerdan las imágenes de Cristo en los retablos de los conventos quiteños. No es cruel de forma caricaturesca. Cree, con sinceridad total, que el sufrimiento es el precio del alma. Es el tipo de hombre cuya fe no tiene grietas, lo cual es, exactamente, su mayor peligro.'));

pages.push(charName('DON RODRIGO ALTAMIRANO'));
pages.push(charDesc('Corregidor de Riobamba, cuarenta y cinco años. Controla los obrajes donde los indígenas trabajan en condiciones que la ley colonial prohíbe y que él aplica de todas formas. No es cruel por convicción sino por costumbre, que es peor.'));

pages.push(charName('ÑUSTA CHIMBO, "LA VOZ"'));
pages.push(charDesc('Mujer indígena puruhá que sirve de intérprete y escribiente al visitador inquisitorial. Colabora, pero su lealtad tiene un fondo que nadie ha sabido leer todavía. Lleva quince años en los márgenes del poder colonial y ha aprendido que los márgenes son, a veces, el único lugar desde donde se puede ver todo.'));
pages.push(blank(2880));

module.exports = { pages, p, d, sep, blank, poetic, sectionTitle, chapterHeading, actDivider, charName, charDesc };
