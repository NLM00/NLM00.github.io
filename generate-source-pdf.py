from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak

root = Path(__file__).resolve().parent
out = root / 'output/pdf/portfolio_codigo_completo_para_redaccion.pdf'
out.parent.mkdir(parents=True, exist_ok=True)
for name, filename in [('Arial', 'arial.ttf'), ('ArialBold', 'arialbd.ttf'), ('Consolas', 'consola.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(Path('C:/Windows/Fonts') / filename)))

def style(name, font, size, leading, color, **kwargs):
    return ParagraphStyle(name, fontName=font, fontSize=size, leading=leading,
                          textColor=colors.HexColor(color), **kwargs)

title = style('title', 'ArialBold', 24, 29, '#211c1f', spaceAfter=12)
body = style('body', 'Arial', 11, 16, '#51464a', spaceAfter=9)
heading = style('heading', 'ArialBold', 17, 21, '#b52d32', spaceAfter=6)
meta = style('meta', 'Arial', 8, 11, '#6f6568', spaceAfter=12)
code = style('code', 'Consolas', 5.8, 7.5, '#211c1f', wordWrap='CJK', splitLongWords=1)

def footer(canvas, doc):
    width, height = A4
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor('#ded5d2'))
    canvas.line(18*mm, 14*mm, width-18*mm, 14*mm)
    canvas.setFont('Arial', 7)
    canvas.setFillColor(colors.HexColor('#766b6d'))
    canvas.drawString(18*mm, 9.5*mm, 'PORTFOLIO DE IGNACIO LUCENA | CÓDIGO FUENTE')
    canvas.drawRightString(width-18*mm, 9.5*mm, str(doc.page))
    canvas.restoreState()

files = ['index.html', 'dokhma.html', 'm30-canoe.html']
story = [Spacer(1, 21*mm), Paragraph('Código completo del portfolio', title),
         Paragraph('Referencia para redactar los textos finales con Gemini.', body),
         Paragraph('El documento contiene el HTML completo de las tres páginas, incluidos los estilos y scripts integrados. Se conservan las etiquetas, los identificadores, las anclas y el orden de los bloques.', body),
         Spacer(1, 5*mm), Paragraph('Orden de lectura', heading),
         Paragraph('1. index.html<br/>2. dokhma.html<br/>3. m30-canoe.html', body),
         Paragraph('Los números grises identifican las líneas del archivo y pueden omitirse al copiar el código.', body),
         PageBreak()]
for index, filename in enumerate(files):
    source = (root / filename).read_text(encoding='utf-8-sig')
    lines = source.splitlines()
    story.append(Paragraph(filename, heading))
    story.append(Paragraph(f'Código fuente completo · {len(lines)} líneas', meta))
    for number, line in enumerate(lines, 1):
        safe = escape(line).replace(' ', '&#160;') or '&#160;'
        story.append(Paragraph(f'<font color="#928689">{number:04d}&#160;&#160;</font>{safe}', code))
    if index < len(files)-1:
        story.append(PageBreak())
doc = SimpleDocTemplate(str(out), pagesize=A4, rightMargin=18*mm, leftMargin=18*mm,
                        topMargin=17*mm, bottomMargin=20*mm,
                        title='Código completo del portfolio para Gemini', author='Ignacio Lucena')
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print(out)
