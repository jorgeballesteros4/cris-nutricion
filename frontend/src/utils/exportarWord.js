import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  ShadingType,
  BorderStyle,
} from 'docx';
import { saveAs } from 'file-saver';

// Función auxiliar para construir cada fila de la tabla de comidas en Word
function crearFilaComida(nombreComida, contenido) {
  return new TableRow({
    children: [
      new TableCell({
        width: { size: 28, type: WidthType.PERCENTAGE },
        shading: { type: ShadingType.CLEAR, fill: 'F2ECE4' },
        margins: { top: 120, bottom: 120, left: 160, right: 160 },
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: nombreComida,
                bold: true,
                color: '2C3B30',
                size: 22,
                font: 'Calibri',
              }),
            ],
          }),
        ],
      }),
      new TableCell({
        width: { size: 72, type: WidthType.PERCENTAGE },
        margins: { top: 120, bottom: 120, left: 160, right: 160 },
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: contenido?.trim() || 'Sin indicaciones registradas.',
                color: '292522',
                size: 22,
                font: 'Calibri',
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

// Función principal que arma el documento Word (.docx) y lo descarga
export async function exportarDietaAWord(paciente) {
  const dieta = paciente.dieta || {};
  const fechaHoy = new Date().toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const alturaMetros = paciente.estatura > 0 ? paciente.estatura / 100 : 1;
  const imc = (paciente.peso / (alturaMetros * alturaMetros)).toFixed(1);

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          // ENCABEZADO DE LA NUTRICIONISTA
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: 'CRISTINA GÓMEZ',
                bold: true,
                size: 36,
                color: '2C3B30',
                font: 'Georgia',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 280 },
            border: {
              bottom: { color: 'B58E63', space: 8, style: BorderStyle.SINGLE, size: 12 },
            },
            children: [
              new TextRun({
                text: 'Nutricionista Clínica Funcional · @crisgomez.nutricion',
                size: 20,
                color: 'B58E63',
                italics: true,
                font: 'Calibri',
              }),
            ],
          }),

          // TÍTULO DEL DOCUMENTO
          new Paragraph({
            spacing: { before: 120, after: 180 },
            children: [
              new TextRun({
                text: 'PLAN NUTRICIONAL PERSONALIZADO',
                bold: true,
                size: 28,
                color: '3E5244',
                font: 'Calibri',
              }),
            ],
          }),

          // DATOS DEL PACIENTE
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({ text: 'Paciente: ', bold: true, size: 22, font: 'Calibri' }),
              new TextRun({ text: paciente.nombre, size: 22, font: 'Calibri' }),
              new TextRun({ text: '     |     Fecha: ', bold: true, size: 22, font: 'Calibri' }),
              new TextRun({ text: fechaHoy, size: 22, font: 'Calibri' }),
            ],
          }),
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({ text: 'Edad: ', bold: true, size: 22, font: 'Calibri' }),
              new TextRun({ text: `${paciente.edad} años   |   `, size: 22, font: 'Calibri' }),
              new TextRun({ text: 'Peso: ', bold: true, size: 22, font: 'Calibri' }),
              new TextRun({ text: `${paciente.peso} kg   |   `, size: 22, font: 'Calibri' }),
              new TextRun({ text: 'Estatura: ', bold: true, size: 22, font: 'Calibri' }),
              new TextRun({ text: `${paciente.estatura} cm   |   `, size: 22, font: 'Calibri' }),
              new TextRun({ text: 'IMC: ', bold: true, size: 22, font: 'Calibri' }),
              new TextRun({ text: imc, size: 22, font: 'Calibri' }),
            ],
          }),
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({ text: 'Objetivo principal: ', bold: true, size: 22, font: 'Calibri' }),
              new TextRun({ text: paciente.objetivo, size: 22, font: 'Calibri' }),
            ],
          }),
          new Paragraph({
            spacing: { after: 240 },
            children: [
              new TextRun({ text: 'Alergias o restricciones: ', bold: true, size: 22, font: 'Calibri' }),
              new TextRun({ text: paciente.alergias || 'Ninguna', size: 22, font: 'Calibri' }),
            ],
          }),

          // TABLA DE LA DIETA DIARIA
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 28, type: WidthType.PERCENTAGE },
                    shading: { type: ShadingType.CLEAR, fill: '3E5244' },
                    margins: { top: 120, bottom: 120, left: 160, right: 160 },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: 'TIEMPO DE COMIDA',
                            bold: true,
                            color: 'FFFFFF',
                            size: 22,
                            font: 'Calibri',
                          }),
                        ],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 72, type: WidthType.PERCENTAGE },
                    shading: { type: ShadingType.CLEAR, fill: '3E5244' },
                    margins: { top: 120, bottom: 120, left: 160, right: 160 },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: 'INDICACIONES Y OPCIONES',
                            bold: true,
                            color: 'FFFFFF',
                            size: 22,
                            font: 'Calibri',
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              crearFilaComida('Desayuno', dieta.desayuno),
              crearFilaComida('Media Mañana', dieta.mediaManana),
              crearFilaComida('Almuerzo', dieta.almuerzo),
              crearFilaComida('Media Tarde', dieta.mediaTarde),
              crearFilaComida('Cena', dieta.cena),
            ],
          }),

          // RECOMENDACIONES GENERALES
          new Paragraph({
            spacing: { before: 280, after: 100 },
            children: [
              new TextRun({
                text: 'RECOMENDACIONES Y HÁBITOS:',
                bold: true,
                size: 24,
                color: '3E5244',
                font: 'Calibri',
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 360 },
            children: [
              new TextRun({
                text:
                  dieta.recomendaciones?.trim() ||
                  'Mantener buena hidratación durante el día, priorizar alimentos naturales y respetar tus señales de saciedad.',
                size: 22,
                font: 'Calibri',
              }),
            ],
          }),

          // FIRMA FINAL
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 300 },
            children: [
              new TextRun({
                text: '“Para que cuidar tu salud vuelva a ser posible”',
                italics: true,
                color: 'B58E63',
                size: 22,
                font: 'Georgia',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 80 },
            children: [
              new TextRun({
                text: 'Cristina Gómez · Nutricionista y Dietista',
                bold: true,
                color: '2C3B30',
                size: 20,
                font: 'Calibri',
              }),
            ],
          }),
        ],
      },
    ],
  });

  // Convierte el documento a un archivo descargable y dispara la descarga
  const blob = await Packer.toBlob(doc);
  const nombreLimpio = paciente.nombre.trim().replace(/\s+/g, '_');
  saveAs(blob, `Plan_Nutricional_${nombreLimpio}.docx`);
}