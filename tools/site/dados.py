"""Dados das aulas (fonte: Cursos/PHGI/modulos.md, páginas antigas e anexo G da auditoria)."""

D = 'https://drive.google.com/file/d/{}/view'

# (slug, título, subtítulo, video, drive)
PHGI = [
    ('Módulo 1', 'Ideias pré-filosóficas', [
        ('m1-aula1-o-sagrado', 'O Sagrado', 'O centro da religião', 'UxXt7lFk-IQ', '1CF9IXIpfnKZq03k_RJtLFO7mzp_7BEOm'),
        ('m1-aula2-as-religioes', 'As Religiões', 'Resposta diante do Sagrado', '2Uk26VFMEoQ', '1Ond9dfd5y_K7DDVroxU68MCl0HRoKk5O'),
        ('m1-aula3-o-pecado', 'O Pecado', 'O sofrimento humano', 'Hnev4QXeUdQ', '1QWnxUuhboVcw8054aVYMnoFYhrlXQCT7'),
        ('m1-aula4-a-morte', 'A Morte', 'Ser ou não ser?', '6PGfquY3PdI', '1aLASxethS7VJloHk2UJ5GLKsBYHT0fy5'),
        ('m1-aula5-o-destino', 'O Destino', 'Eu sou livre?', 'P8R-DZeYzFY', '1tKbviJ7vhQT48pGxQQVZKtsIuBAjeyMF'),
        ('m1-aula6-a-salvacao', 'A Salvação', 'A busca da felicidade', 'VeVbXnG1p8g', '1gbw4shO5nT0qjhSscb_q2f-2XoPJA0VM'),
    ]),
    ('Módulo 2', 'Metafísica', [
        ('m2-aula1-a-ordem', 'A Ordem', 'A ordem do universo', 'bintEGCRokY', '1NTZ1Yvk3yWgS_0qCFsJA5j0TOAJkOUcf'),
        ('m2-aula2-as-formas', 'As Formas', 'O que as coisas são?', 'fN9LRUFdXpY', '17icAQprsmQlwXSmvo3Z67qK2inVFvf70'),
        ('m2-aula3-a-materia', 'A Matéria', 'De que as coisas são feitas?', 'cisvy53X6ZY', '16XKo3Pr9AeFmtydmaYLJpx-9TDu3_djd'),
        ('m2-aula4-o-movimento', 'O Movimento', 'A mudança das coisas', '-N2zRnOswGQ', '1V8kzlvXk2mL__ulpMhB1bnl9QmkbJ15j'),
        ('m2-aula5-as-causas', 'As Causas', 'Por que as coisas acontecem?', 'vzfrcalM4ok', '1KoHYkRDJHSXXduCD12kX0Drp5ISBGO8U'),
        ('m2-aula6-o-ser', 'O Ser', 'A questão fundamental', 'AGucL72L7fE', '1ioi5t2XiseFE1VxkOh_1ohBwQ6P4mef2'),
    ]),
    ('Módulo 3', 'Antropologia filosófica', [
        ('m3-aula1-a-vida', 'A Vida', 'O que é estar vivo?', 'SThINqynOlk', '1m_dfaFKGmIkq4CKS6emvEwGzce06SCij'),
        ('m3-aula2-a-alma', 'A Alma', 'O princípio vital', 'j8ym9VlBYJs', '1DHgvbRsN1s5mwlB72ymjtN4IrNkt1543'),
        ('m3-aula3-o-corpo', 'O Corpo', 'Matéria e forma humana', 'tVqa1Wxehmc', '16lgLVhHrVeEzf0ScXtbfwukz1Yeo81GU'),
        ('m3-aula4-a-pessoa', 'A Pessoa', 'O que nos torna humanos?', '98NCOCxTVHs', '1UF_FJpLxuxmtzRkFn1rYkbWEa2LNlhF7'),
        ('m3-aula5-a-sociedade', 'A Sociedade', 'O ser humano em comunidade', 'rFztfDXuuek', '1GNqov_uyBmO-SzV39HZzmrxWyicNDyBY'),
    ]),
]

CONS = 'Marcelo Consentino'
BOEI = 'Marcus Boeira'

# (número exibido, n do aula.html, título, subtítulo, video, professor | None = Henrique Elfes, nota)
HF = [
    ('Filosofia antiga', [
        ('1', 1, 'O que é Filosofia?', 'Aula de abertura do curso', 'VDmL97qcNsg', None, None),
        ('2', 2, 'Os Pré-socráticos', 'Os primeiros filósofos', 'KQE4rcsBISg', None, None),
        ('3', 3, 'Sócrates', '', '7f1bRh3A2JA', None, None),
        ('4', 4, 'Platão (parte I)', '', 'vuT3t_MXpd4', CONS, None),
        ('5', 5, 'Platão (parte II)', '', 'GD1YPzBSRe4', CONS, None),
        ('6', 6, 'Platão (parte III)', '', '9foXl7mtlVg', None, None),
        ('7', 7, 'Platão (parte IV)', '', 'unRHVuE1xQQ', CONS, None),
        ('8', 8, 'Introdução à Ética Aristotélica', '', '6M5pjuqyCQE', BOEI, None),
        ('9', 9, 'Antropologia Aristotélica (parte I)', 'A visão de homem em Aristóteles', 'kUCNTk82XwA', None, None),
        ('10', 10, 'Antropologia Aristotélica (parte II)', '', 'FKtIuHtCUE8', None, None),
    ]),
    ('Filosofia patrística e medieval', [
        ('11', 11, 'O Conceito de Pessoa e as Primeiras Heresias Cristãs', '', 'Pa1jVmuzyyM', None, None),
        ('12', 12, 'Santo Agostinho', '', 'DbRrjdxdOLY', None, None),
        ('13', 13, 'A Metafísica de São Tomás de Aquino', '', 'wZsXZlysPEY', None, None),
        ('14', 14, 'São Tomás de Aquino e as Cinco Vias', 'As provas da existência de Deus', 'wMXW64yGvFY', None, None),
        ('15', 15, 'Fundamentos da Moral Tomista (parte I)', 'A ética de São Tomás', 'hMbMOhBDuOw', None, None),
        ('16', 16, 'Fundamentos da Moral Tomista (parte II)', '', 'a3PMQ8aEqf4', None, None),
        ('17', 17, 'O Nominalismo', '', 'AqQtqBcb1os', None, None),
        ('18', 18, 'São Tomás de Aquino: Antropologia', 'A visão tomista do homem', 'nhraHXdXzh0', None, None),
    ]),
    ('Filosofia moderna e contemporânea', [
        ('19', 19, 'Descartes e a Dúvida Metódica', 'O racionalismo cartesiano', 'kMyxRnuUV9o', None, None),
        ('20', 20, 'Francis Bacon e o Método Científico', '', 'IjyN-b6Z84A', None, None),
        ('21', 21, 'Espinoza', '<i>Deus sive Natura</i>', 'MpllUngZZXQ', None, None),
        ('22', 22, 'Hobbes e o Contrato Social', 'Filosofia política moderna', 'GK575P79cZM', None, None),
        ('23', 23, 'Leibniz', '', '2sSK88BqFvI', None, None),
        ('24', 24, 'David Hume e o Empirismo', 'O ceticismo humeano', 'OkDS2t2i_e4', None, None),
        ('25', 25, 'Newton', 'Ciência e filosofia natural', 'EazTKOMyXW4', None, None),
        ('26', 26, 'Kant I', '', 'EqGepw832P4', None, None),
        ('27', 27, 'Kant II', '', 'fnb_gF1UX-M', None, None),
        ('28', 28, 'Idealismo Alemão', '', 'pU58FTea_jI', None, None),
        ('29', 29, 'Marx', '', 'KCThDSiJHr8', None, None),
        ('30', 30, 'Kierkegaard I', '', 'XHUiSGO6UsE', None, None),
        ('31', 31, 'Kierkegaard II', '', 'bte44zs5yBc', None, None),
        ('32', 32, 'Nietzsche (parte 1)', '', 'VLj4AMjIZAI', None, 'Atribuição a Henrique Elfes provável, a confirmar'),
        ('32', 33, 'Nietzsche (parte 2)', '', 'mXTRWp5PeM4', None, 'Atribuição a Henrique Elfes provável, a confirmar'),
        ('33', 34, 'Tendências Filosóficas do Final do Século XIX', '', 'JXFuyrIgg0g', None, None),
        ('34', 35, 'Escola de Frankfurt', 'Teoria crítica', '9ul44u79I8k', None, None),
        ('35', 36, 'Personalismo I', 'A filosofia da pessoa', 'aUqhbVRGkJA', None, None),
        ('36', 37, 'Personalismo II', 'A última aula do curso', 'xudHtt8k4yA', None, None),
    ]),
    ('Aula avulsa', [
        ('·', 38, 'Niilismos', 'Aula avulsa, publicada em 2017, fora do curso de 2013–2015', 'ChwPQm5oCYw', None, None),
    ]),
]

GR = [
    ('1', 1, 'Panteísmo I', '', 'eH6xL-CRkac'),
    ('2', 2, 'Panteísmo II', '', 'QtKoIMqTeoY'),
    ('3', 3, 'A Revolução Monoteísta', '', 'aWcnZWFT4sw'),
    ('4', 4, 'Cristianismo', '', 'i9PVlwL480I'),
    ('5', 5, 'Islamismo', '', 'uC3Qxhq-EeM'),
]

REFLEXOES = [
    ('Kb3Dejv5Vxk', 'A leitura e a necessidade de lentidão em nossas vidas'),
    ('c6iF5l0Rd0M', 'A fé só faz sentido para os menos inteligentes?'),
    ('f9irfnqNHrQ', 'Aprendendo a olhar a vida mais profundamente'),
    ('xJUec0F1AJs', 'Afinal, o que é a felicidade?'),
    ('oHgFmVA3GoU', 'Por que não podemos fugir do sofrimento?'),
    ('FUMzpWtGQtM', 'Minha experiência com a virtude da paciência'),
    ('lvXDtsU03kw', 'A virtude não vai te levar ao sucesso'),
    ('R4ht7grT41E', 'A falência do amor nos tempos modernos'),
]

TRAVESSIA = ['O Burrinho Pedrês', 'Pinturas paleolíticas das mãos', 'O Homem que Não Vendeu a Sua Alma',
             'Apologia de Sócrates', 'O Pensador de Rodin', 'A Festa de Babette',
             'A Hora e Vez de Augusto Matraga', 'O Grande Divórcio']

PLAYLIST_PHGI = 'https://www.youtube.com/playlist?list=PL9ymgSAPJFicekzGvT8c0imFDAtof3bUv'
PLAYLIST_HF = 'https://www.youtube.com/playlist?list=PL9ymgSAPJFid17GxrePYsJz31DU7bHPEr'
PLAYLIST_GR = 'https://www.youtube.com/playlist?list=PL9ymgSAPJFifLkJ0PCI2yp8CcELaZxnEJ'
PLAYLIST_REF = 'https://www.youtube.com/playlist?list=PL9ymgSAPJFid_QCVSQNlx8LiGa-gIPNEx'
