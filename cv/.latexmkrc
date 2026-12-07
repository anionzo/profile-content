# latexmk: XeLaTeX -> PDF, file tạm và PDF ở build/, gói định dạng ở style/
$pdf_mode = 5;
$xelatex = 'xelatex -synctex=1 -interaction=nonstopmode -file-line-error %O %S';
$out_dir = 'build';
$bibtex_use = 2;
@default_files = ('cv-vi.tex', 'cv-en.tex');
ensure_path('TEXINPUTS', './style//');
