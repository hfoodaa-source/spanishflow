import { useState, useEffect, useRef } from "react";
import { createClient } from "@supabase/supabase-js";

// ─── Supabase ─────────────────────────────────────────────────────────────────
const supabase = createClient(
  "https://kieakxdjaksfgklddpcb.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtpZWFreGRqYWtzZmdrbGRkcGNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzczNzM4NTMsImV4cCI6MjA5Mjk0OTg1M30.lp_pE2QzRQ2-Oubxl1NNADz3uWazho2pkgvKPTvLglE"
);

// ─── Brand Colors — Vibrant Spanish ──────────────────────────────────────────
const C = {
  bg:       "#1a0a0a",
  surface:  "#2a1010",
  surface2: "#3a1818",
  border:   "#5a2020",
  red:      "#c0392b",
  redLight: "#e74c3c",
  redSoft:  "#ff6b6b",
  gold:     "#f39c12",
  goldSoft: "#f1c40f",
  cream:    "#fdf6e3",
  text:     "#fdf6e3",
  textMuted:"#d4a090",
  textDim:  "#9a6060",
  green:    "#27ae60",
  blue:     "#2980b9",
  purple:   "#8e44ad",
};

const TODAY = new Date().toISOString().split("T")[0];

// ─── Curriculum Data ──────────────────────────────────────────────────────────
const CURRICULUM = {
  A1: {
    label:"A1 — Beginner", color:"#27ae60",
    units:[
      {
        id:"a1u1", title:"First Contact", subtitle:"The Spanish alphabet, sounds & basic greetings",
        lessons:[
          { id:"a1u1l1", title:"The Spanish Alphabet", content:`
# The Spanish Alphabet

Spanish uses the same 27 letters as English, plus one extra: **ñ**

## Pronunciation Guide

| Letter | Name | Sound | Example |
|--------|------|-------|---------|
| a | a | like "ah" | **a**mor (love) |
| e | e | like "eh" | **e**lefante (elephant) |
| i | i | like "ee" | **i**glesia (church) |
| o | o | like "oh" | **o**so (bear) |
| u | u | like "oo" | **u**va (grape) |
| ñ | eñe | like "ny" | **ñ**ame (yam) |

## Key Rules

**H is always silent:** hola = "ola", hotel = "otel"

**LL sounds like "y":** llamar = "ya-mar"

**J sounds like English "h":** jamón = "ha-mon"

**R is rolled:** rojo = "rro-ho"

**V sounds like B:** vino = "bino"

## Accents
Accents (á, é, í, ó, ú) show which syllable to stress:
- café → stress on last syllable: "ca-FEH"
- música → stress on first: "MOO-si-ca"
`, vocab:["a","e","i","o","u","ñ","hola","adiós","gracias","por favor"] },
          { id:"a1u1l2", title:"Greetings & Farewells", content:`
# Greetings & Farewells

## Greetings

| Spanish | English | When to use |
|---------|---------|-------------|
| **Hola** | Hello / Hi | Any time |
| **Buenos días** | Good morning | Morning |
| **Buenas tardes** | Good afternoon | Afternoon |
| **Buenas noches** | Good evening / night | Evening |
| **¿Cómo estás?** | How are you? (informal) | Friends |
| **¿Cómo está usted?** | How are you? (formal) | Strangers/elders |

## Responses

| Spanish | English |
|---------|---------|
| **Muy bien, gracias** | Very well, thank you |
| **Bien, ¿y tú?** | Fine, and you? |
| **Regular** | So-so |
| **Mal** | Bad |

## Farewells

| Spanish | English |
|---------|---------|
| **Adiós** | Goodbye |
| **Hasta luego** | See you later |
| **Hasta mañana** | See you tomorrow |
| **Hasta pronto** | See you soon |
| **Buenas noches** | Good night |

## Polite Expressions

| Spanish | English |
|---------|---------|
| **Por favor** | Please |
| **Gracias** | Thank you |
| **De nada** | You're welcome |
| **Perdón / Disculpe** | Excuse me / Sorry |
| **Lo siento** | I'm sorry |
`, vocab:["hola","buenos días","buenas tardes","buenas noches","adiós","hasta luego","hasta mañana","por favor","gracias","de nada","perdón","lo siento"] },
          { id:"a1u1l3", title:"Introducing Yourself", content:`
# Introducing Yourself

## Key Phrases

| Spanish | English |
|---------|---------|
| **Me llamo...** | My name is... |
| **Soy...** | I am... |
| **¿Cómo te llamas?** | What's your name? (informal) |
| **¿Cómo se llama usted?** | What's your name? (formal) |
| **Mucho gusto** | Nice to meet you |
| **Encantado/a** | Delighted to meet you |
| **Igualmente** | Likewise |

## Where are you from?

| Spanish | English |
|---------|---------|
| **¿De dónde eres?** | Where are you from? |
| **Soy de...** | I am from... |
| **Soy inglés/inglesa** | I am English |
| **Vivo en...** | I live in... |

## Example Dialogue

> — Hola, ¿cómo te llamas?
> — Me llamo Carlos. ¿Y tú?
> — Soy María. Mucho gusto.
> — Encantado, María.

## How old are you?

| Spanish | English |
|---------|---------|
| **¿Cuántos años tienes?** | How old are you? |
| **Tengo 30 años** | I am 30 years old |
| **Tengo... años** | I am ... years old |
`, vocab:["me llamo","soy","¿cómo te llamas?","mucho gusto","encantado","de dónde eres","soy de","tengo años"] },
        ],
        quiz:[
          { q:"How do you say 'Good morning' in Spanish?", options:["Buenas noches","Buenos días","Buenas tardes","Hola"], answer:1 },
          { q:"What does 'Mucho gusto' mean?", options:["Thank you","Goodbye","Nice to meet you","See you later"], answer:2 },
          { q:"How do you say 'My name is...'?", options:["Me gusta...","Soy de...","Me llamo...","Tengo..."], answer:2 },
          { q:"What is 'H' always in Spanish?", options:["Pronounced strongly","Silent","Like English H","Like J"], answer:1 },
          { q:"How do you say 'See you tomorrow'?", options:["Hasta luego","Hasta pronto","Adiós","Hasta mañana"], answer:3 },
        ]
      },
      {
        id:"a1u2", title:"Nouns & Articles", subtitle:"Gender of nouns, el/la/los/las, un/una",
        lessons:[
          { id:"a1u2l1", title:"Gender of Nouns", content:`
# Gender of Nouns

In Spanish, **every noun has a gender** — masculine or feminine. This affects the articles and adjectives you use.

## The Basic Rule

| Ending | Gender | Example |
|--------|--------|---------|
| **-o** | Usually masculine | el libr**o** (the book) |
| **-a** | Usually feminine | la cas**a** (the house) |
| **-ión** | Usually feminine | la naci**ón** (the nation) |
| **-dad / -tad** | Usually feminine | la ciud**ad** (the city) |
| **-ema** | Usually masculine | el probl**ema** (the problem) |

## Common Exceptions
Some words ending in -o are feminine: **la mano** (the hand), **la radio** (the radio)
Some words ending in -a are masculine: **el día** (the day), **el mapa** (the map)

## Tip
When you learn a new noun, always learn it WITH its article:
✅ **el** libro (not just "libro")
✅ **la** casa (not just "casa")
`, vocab:["el libro","la casa","la ciudad","el problema","el día","la nación","el hombre","la mujer","el niño","la niña"] },
          { id:"a1u2l2", title:"Definite Articles (The)", content:`
# Definite Articles — "The"

Spanish has 4 ways to say "the":

| | Singular | Plural |
|---|---|---|
| **Masculine** | **el** | **los** |
| **Feminine** | **la** | **las** |

## Examples

| Spanish | English |
|---------|---------|
| **el** libro | the book |
| **la** casa | the house |
| **los** libros | the books |
| **las** casas | the houses |
| **el** hombre | the man |
| **la** mujer | the woman |
| **los** niños | the children |
| **las** chicas | the girls |

## Special Rule: EL before feminine words starting with stressed A-
- **el** agua (not la agua) — the water
- **el** águila — the eagle
- But: **la** actividad — the activity (unstressed a)

## Contractions
- **a + el = al** → Voy al mercado (I go to the market)
- **de + el = del** → El libro del profesor (The teacher's book)
`, vocab:["el","la","los","las","el libro","la casa","los libros","las casas","al","del"] },
          { id:"a1u2l3", title:"Indefinite Articles (A/Some)", content:`
# Indefinite Articles — "A" and "Some"

| | Singular | Plural |
|---|---|---|
| **Masculine** | **un** | **unos** |
| **Feminine** | **una** | **unas** |

## Examples

| Spanish | English |
|---------|---------|
| **un** libro | a book |
| **una** casa | a house |
| **unos** libros | some books |
| **unas** casas | some houses |
| **un** hombre | a man |
| **una** chica | a girl |

## When to use the definite vs indefinite article

**Definite (el/la)** — specific things you both know about:
- Dame **el** libro → Give me **the** book (a specific one)

**Indefinite (un/una)** — non-specific things:
- Quiero **un** libro → I want **a** book (any book)

## No article needed for:
- Professions: Soy **médico** (I am a doctor)
- Nationalities: Soy **español** (I am Spanish)
`, vocab:["un","una","unos","unas","un libro","una casa","unos amigos","unas chicas"] },
        ],
        quiz:[
          { q:"What is the correct article for 'libro' (book)?", options:["la","lo","el","un"], answer:2 },
          { q:"How do you say 'the houses' in Spanish?", options:["los casas","las casas","el casa","la casas"], answer:1 },
          { q:"'a + el' contracts to:", options:["del","al","a el","le"], answer:1 },
          { q:"What gender is a noun ending in -ión?", options:["Masculine","Feminine","Either","Neither"], answer:1 },
          { q:"Which is correct for 'a girl'?", options:["un chica","el chica","una chica","la chica"], answer:2 },
        ]
      },
      {
        id:"a1u3", title:"Verb SER — To Be", subtitle:"Subject pronouns and the verb ser",
        lessons:[
          { id:"a1u3l1", title:"Subject Pronouns", content:`
# Subject Pronouns

In Spanish, the verb ending usually tells you who is doing the action, so pronouns are often optional. But it helps to know them!

| Spanish | English |
|---------|---------|
| **yo** | I |
| **tú** | you (informal) |
| **él** | he |
| **ella** | she |
| **usted (Ud.)** | you (formal) |
| **nosotros/nosotras** | we |
| **vosotros/vosotras** | you all (Spain) |
| **ellos/ellas** | they |
| **ustedes (Uds.)** | you all (Latin America) |

## Tú vs Usted
- **Tú** — friends, family, children, people your age
- **Usted** — strangers, elders, bosses, formal situations
- When in doubt, use **usted** — it's more polite!
`, vocab:["yo","tú","él","ella","usted","nosotros","ellos","ellas","ustedes"] },
          { id:"a1u3l2", title:"SER — To Be (permanent)", content:`
# The Verb SER — To Be

SER is used for **permanent or inherent characteristics**.

## Conjugation

| Pronoun | SER | Meaning |
|---------|-----|---------|
| yo | **soy** | I am |
| tú | **eres** | you are |
| él/ella/Ud. | **es** | he/she/it is |
| nosotros | **somos** | we are |
| vosotros | **sois** | you all are |
| ellos/Uds. | **son** | they are |

## When to use SER

✅ **Identity/Name:** Soy Carlos — I am Carlos
✅ **Nationality:** Ella es española — She is Spanish
✅ **Profession:** Somos médicos — We are doctors
✅ **Origin:** ¿De dónde eres? — Where are you from?
✅ **Characteristics:** El libro es rojo — The book is red
✅ **Relationships:** Ella es mi madre — She is my mother
✅ **Time/Date:** Son las tres — It is three o'clock

## Examples
- **Yo soy** estudiante — I am a student
- **Tú eres** muy inteligente — You are very intelligent
- **Él es** de Madrid — He is from Madrid
- **Nosotros somos** amigos — We are friends
`, vocab:["soy","eres","es","somos","sois","son","soy de","es español","somos amigos"] },
        ],
        quiz:[
          { q:"How do you say 'I am' using SER?", options:["estoy","soy","tengo","voy"], answer:1 },
          { q:"'She is Spanish' — which form of SER?", options:["soy","eres","es","son"], answer:2 },
          { q:"Which pronoun means 'we'?", options:["ellos","ustedes","nosotros","vosotros"], answer:2 },
          { q:"SER is used for:", options:["Temporary states","Location","Permanent characteristics","Feelings"], answer:2 },
          { q:"'They are' = ?", options:["somos","sois","son","eres"], answer:2 },
        ]
      },
      {
        id:"a1u4", title:"Verb ESTAR — To Be", subtitle:"Location, feelings and temporary states",
        lessons:[
          { id:"a1u4l1", title:"ESTAR — To Be (temporary)", content:`
# The Verb ESTAR — To Be

ESTAR is used for **temporary states, feelings and location**.

## Conjugation

| Pronoun | ESTAR | Meaning |
|---------|-------|---------|
| yo | **estoy** | I am |
| tú | **estás** | you are |
| él/ella/Ud. | **está** | he/she/it is |
| nosotros | **estamos** | we are |
| vosotros | **estáis** | you all are |
| ellos/Uds. | **están** | they are |

## When to use ESTAR

✅ **Location:** Estoy en Madrid — I am in Madrid
✅ **Feelings/States:** Estoy cansado — I am tired
✅ **Health:** ¿Cómo estás? — How are you?
✅ **Temporary conditions:** La sopa está caliente — The soup is hot
✅ **Progressive tenses:** Estoy comiendo — I am eating

## SER vs ESTAR — the key difference

| SER | ESTAR |
|-----|-------|
| Él **es** alto (he IS tall — always) | Él **está** de pie (he IS standing — now) |
| La casa **es** blanca (white — permanent) | La casa **está** sucia (dirty — temporary) |
| **Soy** médico (profession) | **Estoy** enfermo (I'm sick — temporary) |

## Common ESTAR phrases
- **Estoy bien** — I'm fine
- **Estoy cansado/a** — I'm tired
- **Estoy aquí** — I'm here
- **¿Dónde está...?** — Where is...?
`, vocab:["estoy","estás","está","estamos","están","estoy bien","estoy cansado","¿dónde está?","estoy aquí","estar en"] },
        ],
        quiz:[
          { q:"'I am tired' — which verb?", options:["Soy cansado","Estoy cansado","Tengo cansado","Voy cansado"], answer:1 },
          { q:"For location, you use:", options:["SER","TENER","ESTAR","IR"], answer:2 },
          { q:"'Where is the bathroom?' = ?", options:["¿Quién es el baño?","¿Cómo está el baño?","¿Dónde está el baño?","¿Cuándo es el baño?"], answer:2 },
          { q:"ESTAR is for:", options:["Permanent traits","Professions","Nationality","Feelings and location"], answer:3 },
          { q:"'We are in Spain' = ?", options:["Somos en España","Estamos en España","Tenemos en España","Vamos en España"], answer:1 },
        ]
      },
      {
        id:"a1u5", title:"Numbers & Time", subtitle:"Numbers 1-100, telling the time, days and months",
        lessons:[
          { id:"a1u5l1", title:"Numbers 1-100", content:`
# Numbers 1-100

## 1-15 (learn by heart)
| | | |
|---|---|---|
| 1 — **uno** | 6 — **seis** | 11 — **once** |
| 2 — **dos** | 7 — **siete** | 12 — **doce** |
| 3 — **tres** | 8 — **ocho** | 13 — **trece** |
| 4 — **cuatro** | 9 — **nueve** | 14 — **catorce** |
| 5 — **cinco** | 10 — **diez** | 15 — **quince** |

## 16-29 (compound — "diez y..." → "dieci...")
| | |
|---|---|
| 16 — **dieciséis** | 20 — **veinte** |
| 17 — **diecisiete** | 21 — **veintiuno** |
| 18 — **dieciocho** | 25 — **veinticinco** |
| 19 — **diecinueve** | 29 — **veintinueve** |

## Tens
| | |
|---|---|
| 30 — **treinta** | 70 — **setenta** |
| 40 — **cuarenta** | 80 — **ochenta** |
| 50 — **cincuenta** | 90 — **noventa** |
| 60 — **sesenta** | 100 — **cien** |

## Compound numbers (31-99): tens + **y** + units
- 31 = treinta **y** uno
- 45 = cuarenta **y** cinco
- 78 = setenta **y** ocho
`, vocab:["uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve","diez","veinte","treinta","cuarenta","cincuenta","cien"] },
          { id:"a1u5l2", title:"Days, Months & Seasons", content:`
# Days, Months & Seasons

## Days of the Week (los días de la semana)
Note: days are **lowercase** in Spanish and are **masculine**!

| Spanish | English |
|---------|---------|
| **el lunes** | Monday |
| **el martes** | Tuesday |
| **el miércoles** | Wednesday |
| **el jueves** | Thursday |
| **el viernes** | Friday |
| **el sábado** | Saturday |
| **el domingo** | Sunday |

## Months (los meses)
Also **lowercase** in Spanish!

| | | |
|---|---|---|
| enero — January | mayo — May | septiembre — September |
| febrero — February | junio — June | octubre — October |
| marzo — March | julio — July | noviembre — November |
| abril — April | agosto — August | diciembre — December |

## Seasons (las estaciones)
- **la primavera** — spring
- **el verano** — summer
- **el otoño** — autumn
- **el invierno** — winter

## Useful phrases
- **Hoy es lunes** — Today is Monday
- **Mañana es martes** — Tomorrow is Tuesday
- **¿Qué día es hoy?** — What day is today?
- **¿En qué mes estamos?** — What month are we in?
`, vocab:["lunes","martes","miércoles","jueves","viernes","sábado","domingo","enero","febrero","marzo","julio","diciembre","primavera","verano","otoño","invierno"] },
        ],
        quiz:[
          { q:"What is 'fifteen' in Spanish?", options:["catorce","quince","dieciséis","trece"], answer:1 },
          { q:"How do you say '45'?", options:["cuarenta cinco","cuarenta y cinco","cincuenta y cuatro","cuatro y cinco"], answer:1 },
          { q:"'Wednesday' in Spanish?", options:["martes","jueves","miércoles","viernes"], answer:2 },
          { q:"'July' in Spanish?", options:["junio","agosto","enero","julio"], answer:3 },
          { q:"Days of the week in Spanish are:", options:["Capitalized","Lowercase","Feminine","Always plural"], answer:1 },
        ]
      },
    ]
  },
  A2: {
    label:"A2 — Elementary", color:"#2980b9",
    units:[
      { id:"a2u1", title:"Verb TENER — To Have", subtitle:"Possession, age and common expressions", lessons:[], quiz:[] },
      { id:"a2u2", title:"Regular -AR Verbs", subtitle:"Present tense of regular verbs", lessons:[], quiz:[] },
      { id:"a2u3", title:"Regular -ER/-IR Verbs", subtitle:"More present tense verbs", lessons:[], quiz:[] },
      { id:"a2u4", title:"Adjectives", subtitle:"Describing people and things", lessons:[], quiz:[] },
      { id:"a2u5", title:"Question Words", subtitle:"Interrogatives: qué, quién, dónde, cuándo, cómo, por qué", lessons:[], quiz:[] },
    ]
  },
  B1: { label:"B1 — Intermediate", color:"#8e44ad", units:[] },
  B2: { label:"B2 — Upper Intermediate", color:"#e67e22", units:[] },
  C1: { label:"C1 — Advanced", color:"#e74c3c", units:[] },
  C2: { label:"C2 — Mastery", color:"#c0392b", units:[] },
};

// ─── Vocabulary Bank (top 100 from 2000 most common) ─────────────────────────
const VOCAB_BANK = [
  {id:1,es:"de",en:"of/from",ex:"Soy de España.",cat:"Prepositions",level:"A1"},
  {id:2,es:"que",en:"that/which",ex:"La casa que compré es grande.",cat:"Connectors",level:"A1"},
  {id:3,es:"no",en:"no/not",ex:"No tengo dinero.",cat:"Basics",level:"A1"},
  {id:4,es:"a",en:"to/at",ex:"Voy a la tienda.",cat:"Prepositions",level:"A1"},
  {id:5,es:"la",en:"the (fem.)",ex:"La casa es blanca.",cat:"Articles",level:"A1"},
  {id:6,es:"el",en:"the (masc.)",ex:"El libro es interesante.",cat:"Articles",level:"A1"},
  {id:7,es:"en",en:"in/on",ex:"Estoy en casa.",cat:"Prepositions",level:"A1"},
  {id:8,es:"y",en:"and",ex:"Tú y yo somos amigos.",cat:"Connectors",level:"A1"},
  {id:9,es:"es",en:"is/it is",ex:"Él es médico.",cat:"Verbs",level:"A1"},
  {id:10,es:"los",en:"the (masc. pl.)",ex:"Los libros son míos.",cat:"Articles",level:"A1"},
  {id:11,es:"se",en:"himself/herself",ex:"Se llama María.",cat:"Pronouns",level:"A1"},
  {id:12,es:"del",en:"of the",ex:"El libro del profesor.",cat:"Articles",level:"A1"},
  {id:13,es:"las",en:"the (fem. pl.)",ex:"Las casas son grandes.",cat:"Articles",level:"A1"},
  {id:14,es:"un",en:"a/an (masc.)",ex:"Tengo un perro.",cat:"Articles",level:"A1"},
  {id:15,es:"por",en:"for/by/through",ex:"Gracias por todo.",cat:"Prepositions",level:"A1"},
  {id:16,es:"con",en:"with",ex:"Voy con mi amigo.",cat:"Prepositions",level:"A1"},
  {id:17,es:"una",en:"a/an (fem.)",ex:"Quiero una manzana.",cat:"Articles",level:"A1"},
  {id:18,es:"su",en:"his/her/its",ex:"Su casa es bonita.",cat:"Pronouns",level:"A1"},
  {id:19,es:"para",en:"for/in order to",ex:"Esto es para ti.",cat:"Prepositions",level:"A1"},
  {id:20,es:"al",en:"to the",ex:"Voy al mercado.",cat:"Articles",level:"A1"},
  {id:21,es:"hola",en:"hello",ex:"¡Hola! ¿Cómo estás?",cat:"Greetings",level:"A1"},
  {id:22,es:"gracias",en:"thank you",ex:"Muchas gracias por tu ayuda.",cat:"Greetings",level:"A1"},
  {id:23,es:"por favor",en:"please",ex:"¿Puedes ayudarme, por favor?",cat:"Greetings",level:"A1"},
  {id:24,es:"adiós",en:"goodbye",ex:"Adiós, hasta mañana.",cat:"Greetings",level:"A1"},
  {id:25,es:"sí",en:"yes",ex:"Sí, me gusta el español.",cat:"Basics",level:"A1"},
  {id:26,es:"casa",en:"house/home",ex:"Mi casa es tu casa.",cat:"Places",level:"A1"},
  {id:27,es:"tiempo",en:"time/weather",ex:"No tengo tiempo.",cat:"Basics",level:"A1"},
  {id:28,es:"año",en:"year",ex:"Tengo treinta años.",cat:"Time",level:"A1"},
  {id:29,es:"día",en:"day",ex:"Hoy es un buen día.",cat:"Time",level:"A1"},
  {id:30,es:"hombre",en:"man",ex:"El hombre es alto.",cat:"People",level:"A1"},
  {id:31,es:"mujer",en:"woman",ex:"La mujer trabaja aquí.",cat:"People",level:"A1"},
  {id:32,es:"niño",en:"boy/child",ex:"El niño juega en el parque.",cat:"People",level:"A1"},
  {id:33,es:"amigo",en:"friend",ex:"Él es mi mejor amigo.",cat:"People",level:"A1"},
  {id:34,es:"madre",en:"mother",ex:"Mi madre cocina muy bien.",cat:"Family",level:"A1"},
  {id:35,es:"padre",en:"father",ex:"Mi padre trabaja en Madrid.",cat:"Family",level:"A1"},
  {id:36,es:"hermano",en:"brother",ex:"Tengo dos hermanos.",cat:"Family",level:"A1"},
  {id:37,es:"hermana",en:"sister",ex:"Mi hermana vive en Barcelona.",cat:"Family",level:"A1"},
  {id:38,es:"agua",en:"water",ex:"Quiero un vaso de agua.",cat:"Food & Drink",level:"A1"},
  {id:39,es:"comer",en:"to eat",ex:"Me gusta comer pizza.",cat:"Verbs",level:"A1"},
  {id:40,es:"beber",en:"to drink",ex:"¿Qué quieres beber?",cat:"Verbs",level:"A1"},
  {id:41,es:"hablar",en:"to speak/talk",ex:"Quiero hablar español.",cat:"Verbs",level:"A1"},
  {id:42,es:"ir",en:"to go",ex:"Voy al trabajo mañana.",cat:"Verbs",level:"A1"},
  {id:43,es:"tener",en:"to have",ex:"Tengo un libro.",cat:"Verbs",level:"A1"},
  {id:44,es:"hacer",en:"to do/make",ex:"¿Qué haces hoy?",cat:"Verbs",level:"A1"},
  {id:45,es:"poder",en:"to be able to/can",ex:"¿Puedes ayudarme?",cat:"Verbs",level:"A1"},
  {id:46,es:"querer",en:"to want/love",ex:"Quiero aprender español.",cat:"Verbs",level:"A1"},
  {id:47,es:"grande",en:"big/large",ex:"La ciudad es muy grande.",cat:"Adjectives",level:"A1"},
  {id:48,es:"pequeño",en:"small/little",ex:"Tengo un perro pequeño.",cat:"Adjectives",level:"A1"},
  {id:49,es:"bueno",en:"good",ex:"Es un buen libro.",cat:"Adjectives",level:"A1"},
  {id:50,es:"malo",en:"bad",ex:"El tiempo está malo hoy.",cat:"Adjectives",level:"A1"},
];

// ─── Shared UI Components ─────────────────────────────────────────────────────
function Btn({ children, onClick, variant="primary", small, disabled }) {
  const styles = {
    primary:{background:`linear-gradient(135deg,${C.red},${C.redLight})`,color:"white",border:"none",fontWeight:700},
    secondary:{background:"transparent",color:C.textMuted,border:`1px solid ${C.border}`},
    ghost:{background:C.surface2,color:C.text,border:`1px solid ${C.border}`},
    gold:{background:`linear-gradient(135deg,${C.gold},${C.goldSoft})`,color:"#1a0a0a",border:"none",fontWeight:700},
    success:{background:`linear-gradient(135deg,#27ae60,#2ecc71)`,color:"white",border:"none",fontWeight:700},
    danger:{background:"#c0392b22",color:"#ff6b6b",border:"1px solid #c0392b44"},
  };
  return (
    <button onClick={disabled?undefined:onClick} disabled={disabled}
      style={{...styles[variant],padding:small?"6px 14px":"10px 22px",borderRadius:10,fontSize:small?12:14,cursor:disabled?"not-allowed":"pointer",fontFamily:"inherit",display:"inline-flex",alignItems:"center",gap:6,opacity:disabled?0.5:1,transition:"all 0.15s"}}>
      {children}
    </button>
  );
}

function Badge({ label, color }) {
  return <span style={{display:"inline-block",padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700,background:color+"22",color,border:`1px solid ${color}44`}}>{label}</span>;
}

function ProgressBar({ value, max, color=C.red, height=8 }) {
  const pct = Math.min(100, Math.round((value/Math.max(max,1))*100));
  return (
    <div style={{background:C.surface2,borderRadius:height,height,overflow:"hidden"}}>
      <div style={{height:"100%",borderRadius:height,background:color,width:`${pct}%`,transition:"width 0.5s"}} />
    </div>
  );
}

// ─── Login ────────────────────────────────────────────────────────────────────
function Login({ onLogin }) {
  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  const [err,setErr]=useState("");
  const [loading,setLoading]=useState(false);
  const [mode,setMode]=useState("signin");
  const [msg,setMsg]=useState("");

  async function signIn(){
    if(!email||!pass){setErr("Please enter your email and password.");return;}
    setLoading(true);setErr("");
    const{data,error}=await supabase.auth.signInWithPassword({email,password:pass});
    setLoading(false);
    if(error){setErr(error.message);return;}
    const u=data.user;
    onLogin({email:u.email,name:u.user_metadata?.full_name||u.email.split("@")[0],id:u.id});
  }

  async function resetPwd(){
    if(!email){setErr("Enter your email first.");return;}
    await supabase.auth.resetPasswordForEmail(email);
    setMsg("Password reset email sent!");setMode("signin");
  }

  return (
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:20,
      backgroundImage:"radial-gradient(ellipse at 20% 50%, #3a1010 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, #1a0a2a 0%, transparent 60%)"}}>
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:24,padding:"48px 40px",width:"100%",maxWidth:420,boxShadow:"0 40px 100px #00000090"}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <div style={{fontSize:52,marginBottom:12}}>🇪🇸</div>
          <div style={{fontSize:28,fontWeight:800,color:C.cream,letterSpacing:"-0.02em"}}>SpanishFlow</div>
          <div style={{fontSize:13,color:C.textMuted,marginTop:6}}>Your Personal Spanish Learning System</div>
        </div>
        <div style={{marginBottom:13}}>
          <div style={{fontSize:11,color:C.textMuted,marginBottom:5,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.07em"}}>Email</div>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)}
            placeholder="you@email.com"
            style={{width:"100%",background:C.surface2,border:`1px solid ${C.border}`,borderRadius:10,padding:"11px 14px",color:C.text,fontSize:14,outline:"none"}} />
        </div>
        {mode==="signin"&&<div style={{marginBottom:13}}>
          <div style={{fontSize:11,color:C.textMuted,marginBottom:5,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.07em"}}>Password</div>
          <input type="password" value={pass} onChange={e=>setPass(e.target.value)}
            placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&signIn()}
            style={{width:"100%",background:C.surface2,border:`1px solid ${C.border}`,borderRadius:10,padding:"11px 14px",color:C.text,fontSize:14,outline:"none"}} />
        </div>}
        {err&&<div style={{color:"#ff6b6b",fontSize:13,marginBottom:12,padding:"9px 13px",background:"#c0392b18",borderRadius:9,border:"1px solid #c0392b44"}}>{err}</div>}
        {msg&&<div style={{color:C.green,fontSize:13,marginBottom:12,padding:"9px 13px",background:C.green+"18",borderRadius:9}}>{msg}</div>}
        <Btn onClick={mode==="signin"?signIn:resetPwd}>{loading?"Please wait…":mode==="signin"?"¡Vamos! Sign In →":"Send Reset Email"}</Btn>
        <div style={{textAlign:"center",marginTop:16}}>
          {mode==="signin"
            ?<button onClick={()=>{setMode("reset");setErr("");}} style={{background:"none",border:"none",color:C.textDim,fontSize:12,cursor:"pointer",textDecoration:"underline",fontFamily:"inherit"}}>Forgot password?</button>
            :<button onClick={()=>{setMode("signin");setErr("");}} style={{background:"none",border:"none",color:C.textDim,fontSize:12,cursor:"pointer",textDecoration:"underline",fontFamily:"inherit"}}>← Back to Sign In</button>
          }
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard({ progress, user, setView, setSelectedUnit }) {
  const currentLevel = "A1";
  const totalXP = progress.xp || 0;
  const streak = progress.streak || 0;
  const wordsLearned = progress.wordsLearned?.length || 0;
  const lessonsComplete = progress.lessonsComplete?.length || 0;

  const xpToNext = 500;
  const greeting = new Date().getHours() < 12 ? "¡Buenos días" : new Date().getHours() < 18 ? "¡Buenas tardes" : "¡Buenas noches";

  return (
    <div>
      {/* Header */}
      <div style={{marginBottom:28}}>
        <div style={{fontSize:26,fontWeight:800,color:C.cream}}>{greeting}, {user.name}! 👋</div>
        <div style={{fontSize:13,color:C.textMuted,marginTop:4}}>¿Listo para aprender? Ready to learn? · {TODAY}</div>
      </div>

      {/* XP + Streak row */}
      <div style={{display:"flex",gap:14,marginBottom:24,flexWrap:"wrap"}}>
        {[
          {icon:"⭐",label:"Total XP",value:totalXP,sub:"experience points",color:C.gold},
          {icon:"🔥",label:"Day Streak",value:streak,sub:"days in a row",color:C.redSoft},
          {icon:"📚",label:"Words Learned",value:wordsLearned,sub:"in your bank",color:C.blue},
          {icon:"✅",label:"Lessons Done",value:lessonsComplete,sub:"completed",color:C.green},
          {icon:"🎯",label:"Current Level",value:currentLevel,sub:"CEFR level",color:C.purple},
        ].map((s,i)=>(
          <div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"18px 20px",flex:1,minWidth:120,position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:s.color,opacity:0.8}} />
            <div style={{fontSize:22,marginBottom:8}}>{s.icon}</div>
            <div style={{fontSize:24,fontWeight:800,color:s.color,lineHeight:1}}>{s.value}</div>
            <div style={{fontSize:11,color:C.textDim,marginTop:4,textTransform:"uppercase",letterSpacing:"0.08em"}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Level progress */}
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:22,marginBottom:20}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
          <div>
            <div style={{fontSize:15,fontWeight:700,color:C.cream}}>Level Progress — A1 Beginner</div>
            <div style={{fontSize:12,color:C.textMuted,marginTop:2}}>Complete all A1 units to unlock A2</div>
          </div>
          <div style={{fontSize:13,color:C.gold,fontWeight:700}}>{totalXP} / {xpToNext} XP</div>
        </div>
        <ProgressBar value={totalXP} max={xpToNext} color={C.gold} height={12} />
        <div style={{display:"flex",gap:8,marginTop:16,flexWrap:"wrap"}}>
          {CURRICULUM.A1.units.map((u,i)=>{
            const done = progress.unitsComplete?.includes(u.id);
            return (
              <div key={u.id} onClick={()=>{setSelectedUnit(u);setView("lesson");}}
                style={{background:done?C.green+"22":C.surface2,border:`1px solid ${done?C.green+"44":C.border}`,borderRadius:10,padding:"8px 14px",cursor:"pointer",flex:"1 1 140px"}}>
                <div style={{fontSize:11,fontWeight:700,color:done?C.green:C.textMuted}}>Unit {i+1} {done?"✅":""}</div>
                <div style={{fontSize:12,color:C.text,marginTop:2}}>{u.title}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick actions */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:20}}>
        <div onClick={()=>setView("flashcards")} style={{background:`linear-gradient(135deg,#3a1010,#5a1818)`,border:`1px solid ${C.border}`,borderRadius:14,padding:22,cursor:"pointer",transition:"transform 0.2s"}}>
          <div style={{fontSize:32,marginBottom:10}}>🃏</div>
          <div style={{fontSize:16,fontWeight:700,color:C.cream}}>Flashcards</div>
          <div style={{fontSize:12,color:C.textMuted,marginTop:4}}>Review your vocabulary with spaced repetition</div>
        </div>
        <div onClick={()=>setView("exercises")} style={{background:`linear-gradient(135deg,#0a1a3a,#1a2a5a)`,border:`1px solid #2a3a6a`,borderRadius:14,padding:22,cursor:"pointer"}}>
          <div style={{fontSize:32,marginBottom:10}}>💪</div>
          <div style={{fontSize:16,fontWeight:700,color:C.cream}}>Exercises</div>
          <div style={{fontSize:12,color:C.textMuted,marginTop:4}}>Practice grammar and vocabulary drills</div>
        </div>
        <div onClick={()=>setView("lessons")} style={{background:`linear-gradient(135deg,#1a0a3a,#2a1a5a)`,border:`1px solid #3a2a6a`,borderRadius:14,padding:22,cursor:"pointer"}}>
          <div style={{fontSize:32,marginBottom:10}}>📖</div>
          <div style={{fontSize:16,fontWeight:700,color:C.cream}}>Lessons</div>
          <div style={{fontSize:12,color:C.textMuted,marginTop:4}}>Structured CEFR curriculum A1-C2</div>
        </div>
        <div onClick={()=>setView("ai")} style={{background:`linear-gradient(135deg,#0a2a0a,#1a4a1a)`,border:`1px solid #2a5a2a`,borderRadius:14,padding:22,cursor:"pointer"}}>
          <div style={{fontSize:32,marginBottom:10}}>🤖</div>
          <div style={{fontSize:16,fontWeight:700,color:C.cream}}>AI Tutor</div>
          <div style={{fontSize:12,color:C.textMuted,marginTop:4}}>Chat, ask questions, get corrections</div>
        </div>
      </div>

      {/* Today's words */}
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:22}}>
        <div style={{fontSize:15,fontWeight:700,color:C.cream,marginBottom:16}}>📝 Today's Vocabulary Preview</div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          {VOCAB_BANK.slice(20,28).map(w=>(
            <div key={w.id} style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:10,padding:"10px 16px",textAlign:"center",flex:"1 1 100px"}}>
              <div style={{fontSize:16,fontWeight:800,color:C.gold}}>{w.es}</div>
              <div style={{fontSize:12,color:C.textMuted,marginTop:3}}>{w.en}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Lessons Browser ──────────────────────────────────────────────────────────
function Lessons({ progress, setProgress, setView, setSelectedUnit }) {
  return (
    <div>
      <div style={{fontSize:22,fontWeight:800,color:C.cream,marginBottom:6}}>📖 Lessons</div>
      <div style={{fontSize:13,color:C.textMuted,marginBottom:24}}>Structured CEFR curriculum — complete units to unlock the next level</div>
      {Object.entries(CURRICULUM).map(([lvl,data])=>(
        <div key={lvl} style={{marginBottom:28}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
            <div style={{width:44,height:44,borderRadius:12,background:data.color+"22",border:`2px solid ${data.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:800,color:data.color}}>{lvl}</div>
            <div>
              <div style={{fontSize:16,fontWeight:700,color:C.cream}}>{data.label}</div>
              <div style={{fontSize:12,color:C.textDim}}>{data.units.length} units</div>
            </div>
          </div>
          {data.units.length===0
            ? <div style={{color:C.textDim,fontSize:13,padding:"12px 16px",background:C.surface2,borderRadius:10,border:`1px solid ${C.border}`}}>🔒 Complete {Object.keys(CURRICULUM)[Object.keys(CURRICULUM).indexOf(lvl)-1]||"A1"} to unlock</div>
            : <div style={{display:"flex",flexDirection:"column",gap:10}}>
                {data.units.map((u,i)=>{
                  const done = progress.unitsComplete?.includes(u.id);
                  const prevLvl = Object.keys(CURRICULUM)[Object.keys(CURRICULUM).indexOf(lvl)-1];
                  const locked = lvl!=="A1" && !(progress.levelsComplete||[]).includes(prevLvl);
                  return (
                    <div key={u.id} onClick={()=>{ if(!locked){setSelectedUnit(u);setView("lesson");} }}
                      style={{background:C.surface,border:`2px solid ${done?data.color+"44":C.border}`,borderRadius:12,padding:"16px 20px",cursor:locked?"not-allowed":"pointer",opacity:locked?0.5:1,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <div>
                        <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:4}}>
                          <span style={{fontSize:12,fontWeight:700,color:data.color}}>Unit {i+1}</span>
                          {done&&<Badge label="✅ Complete" color={C.green} />}
                          {locked&&<Badge label="🔒 Locked" color={C.textDim} />}
                        </div>
                        <div style={{fontSize:15,fontWeight:700,color:C.cream}}>{u.title}</div>
                        <div style={{fontSize:12,color:C.textMuted,marginTop:2}}>{u.subtitle}</div>
                      </div>
                      <div style={{fontSize:12,color:C.textDim,textAlign:"right"}}>
                        <div>{u.lessons.length} lessons</div>
                        <div style={{marginTop:4}}>{u.quiz.length} quiz Qs</div>
                      </div>
                    </div>
                  );
                })}
              </div>
          }
        </div>
      ))}
    </div>
  );
}

// ─── Lesson Viewer ────────────────────────────────────────────────────────────
function LessonViewer({ unit, progress, setProgress, setView }) {
  const [step, setStep] = useState("lessons"); // lessons | quiz | result
  const [lessonIdx, setLessonIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizDone, setQuizDone] = useState(false);
  const [score, setScore] = useState(0);

  if(!unit) return null;

  const currentLesson = unit.lessons[lessonIdx];

  function submitQuiz() {
    let correct = 0;
    unit.quiz.forEach((q,i)=>{ if(quizAnswers[i]===q.answer) correct++; });
    const sc = Math.round((correct/unit.quiz.length)*100);
    setScore(sc);
    setQuizDone(true);
    if(sc>=80){
      const xpGain = 50;
      setProgress(p=>({
        ...p,
        xp:(p.xp||0)+xpGain,
        unitsComplete:[...new Set([...(p.unitsComplete||[]),unit.id])],
        lessonsComplete:[...new Set([...(p.lessonsComplete||[]),...unit.lessons.map(l=>l.id)])],
      }));
    }
    setStep("result");
  }

  // Simple markdown-like renderer
  function renderContent(text) {
    return text.split("\n").map((line,i)=>{
      if(line.startsWith("# ")) return <h2 key={i} style={{fontSize:20,fontWeight:800,color:C.cream,margin:"16px 0 10px"}}>{line.slice(2)}</h2>;
      if(line.startsWith("## ")) return <h3 key={i} style={{fontSize:16,fontWeight:700,color:C.gold,margin:"14px 0 8px"}}>{line.slice(3)}</h3>;
      if(line.startsWith("| ")) return null; // handled below as table
      if(line.startsWith("✅")) return <div key={i} style={{padding:"4px 0",color:C.green,fontSize:13}}>{line}</div>;
      if(line.startsWith("- ")) return <div key={i} style={{padding:"3px 0 3px 12px",color:C.textMuted,fontSize:13,borderLeft:`2px solid ${C.border}`}}>• {line.slice(2)}</div>;
      if(line.trim()==="") return <div key={i} style={{height:8}} />;
      // Bold inline
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      if(parts.length>1) return <p key={i} style={{fontSize:13,color:C.textMuted,lineHeight:1.7,margin:"3px 0"}}>{parts.map((p,j)=>p.startsWith("**")?<strong key={j} style={{color:C.cream}}>{p.slice(2,-2)}</strong>:p)}</p>;
      return <p key={i} style={{fontSize:13,color:C.textMuted,lineHeight:1.7,margin:"3px 0"}}>{line}</p>;
    });
  }

  // Render markdown tables
  function renderTable(text) {
    const lines = text.split("\n").filter(l=>l.trim());
    const tableBlocks = [];
    let inTable = false;
    let tableLines = [];
    lines.forEach(line=>{
      if(line.startsWith("|")){ inTable=true; tableLines.push(line); }
      else { if(inTable){ tableBlocks.push(tableLines); tableLines=[]; inTable=false; } }
    });
    if(tableLines.length) tableBlocks.push(tableLines);
    return tableBlocks;
  }

  function renderLesson(content) {
    // Split into table and non-table sections
    const sections = content.split("\n");
    const result = [];
    let tableRows = [];
    let normalLines = [];

    sections.forEach((line,i)=>{
      if(line.startsWith("|")){
        if(normalLines.length){ result.push(<div key={`n${i}`}>{renderContent(normalLines.join("\n"))}</div>); normalLines=[]; }
        tableRows.push(line);
      } else {
        if(tableRows.length){
          const rows = tableRows.filter(r=>!r.match(/^\|[-| ]+\|$/));
          result.push(
            <div key={`t${i}`} style={{overflowX:"auto",marginBottom:12}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                <tbody>
                  {rows.map((row,ri)=>{
                    const cells = row.split("|").filter(c=>c.trim());
                    const isHeader = ri===0;
                    return <tr key={ri} style={{background:ri%2===0?C.surface2:"transparent"}}>
                      {cells.map((cell,ci)=>(
                        <td key={ci} style={{padding:"8px 12px",border:`1px solid ${C.border}`,color:isHeader?C.gold:C.text,fontWeight:isHeader?700:400,whiteSpace:"nowrap"}}>
                          {cell.trim().replace(/\*\*/g,"")}
                        </td>
                      ))}
                    </tr>;
                  })}
                </tbody>
              </table>
            </div>
          );
          tableRows=[];
        }
        normalLines.push(line);
      }
    });
    if(normalLines.length) result.push(<div key="last">{renderContent(normalLines.join("\n"))}</div>);
    if(tableRows.length){
      const rows = tableRows.filter(r=>!r.match(/^\|[-| ]+\|$/));
      result.push(<div key="lasttable" style={{overflowX:"auto",marginBottom:12}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}><tbody>{rows.map((row,ri)=>{const cells=row.split("|").filter(c=>c.trim());const isHeader=ri===0;return<tr key={ri} style={{background:ri%2===0?C.surface2:"transparent"}}>{cells.map((cell,ci)=><td key={ci} style={{padding:"8px 12px",border:`1px solid ${C.border}`,color:isHeader?C.gold:C.text,fontWeight:isHeader?700:400}}>{cell.trim().replace(/\*\*/g,"")}</td>)}</tr>})}</tbody></table></div>);
    }
    return result;
  }

  return (
    <div>
      {/* Header */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <div>
          <button onClick={()=>setView("lessons")} style={{background:"none",border:"none",color:C.textMuted,cursor:"pointer",fontSize:13,fontFamily:"inherit",marginBottom:6,display:"flex",alignItems:"center",gap:6}}>← Back to Lessons</button>
          <div style={{fontSize:20,fontWeight:800,color:C.cream}}>{unit.title}</div>
          <div style={{fontSize:12,color:C.textMuted}}>{unit.subtitle}</div>
        </div>
        <div style={{display:"flex",gap:8}}>
          <Btn small variant={step==="lessons"?"gold":"ghost"} onClick={()=>setStep("lessons")}>📖 Lessons</Btn>
          {unit.quiz.length>0&&<Btn small variant={step==="quiz"||step==="result"?"gold":"ghost"} onClick={()=>{setStep("quiz");setQuizDone(false);setQuizAnswers({});}}>🧠 Quiz</Btn>}
        </div>
      </div>

      {step==="lessons"&&currentLesson&&(
        <div>
          {/* Lesson tabs */}
          <div style={{display:"flex",gap:6,marginBottom:18,flexWrap:"wrap"}}>
            {unit.lessons.map((l,i)=>{
              const done=progress.lessonsComplete?.includes(l.id);
              return <button key={l.id} onClick={()=>setLessonIdx(i)} style={{padding:"7px 16px",borderRadius:8,border:`1px solid ${lessonIdx===i?C.red+"66":C.border}`,background:lessonIdx===i?C.red+"22":"transparent",color:lessonIdx===i?C.redSoft:C.textMuted,fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:lessonIdx===i?700:400}}>{done?"✅ ":""}{l.title}</button>;
            })}
          </div>
          {/* Lesson content */}
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:28,marginBottom:16}}>
            {renderLesson(currentLesson.content)}
          </div>
          {/* Vocab preview */}
          {currentLesson.vocab?.length>0&&(
            <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:20,marginBottom:16}}>
              <div style={{fontSize:14,fontWeight:700,color:C.gold,marginBottom:12}}>📝 Key Vocabulary</div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {currentLesson.vocab.map(w=>(
                  <div key={w} style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:8,padding:"7px 14px",fontSize:13,color:C.cream,fontWeight:600}}>{w}</div>
                ))}
              </div>
            </div>
          )}
          {/* Navigation */}
          <div style={{display:"flex",gap:10,justifyContent:"space-between"}}>
            <Btn variant="ghost" onClick={()=>setLessonIdx(Math.max(0,lessonIdx-1))} disabled={lessonIdx===0}>← Previous</Btn>
            {lessonIdx<unit.lessons.length-1
              ?<Btn onClick={()=>{setLessonIdx(lessonIdx+1);setProgress(p=>({...p,lessonsComplete:[...new Set([...(p.lessonsComplete||[]),currentLesson.id])],xp:(p.xp||0)+10}))}}>Next Lesson → (+10 XP)</Btn>
              :unit.quiz.length>0&&<Btn variant="gold" onClick={()=>setStep("quiz")}>Take the Quiz → 🧠</Btn>
            }
          </div>
        </div>
      )}

      {step==="quiz"&&!quizDone&&(
        <div>
          <div style={{fontSize:16,fontWeight:700,color:C.cream,marginBottom:20}}>{unit.title} — Quiz ({unit.quiz.length} questions)</div>
          {unit.quiz.map((q,qi)=>(
            <div key={qi} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:22,marginBottom:14}}>
              <div style={{fontSize:14,fontWeight:600,color:C.cream,marginBottom:16}}>{qi+1}. {q.q}</div>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {q.options.map((opt,oi)=>(
                  <button key={oi} onClick={()=>setQuizAnswers(p=>({...p,[qi]:oi}))}
                    style={{padding:"11px 16px",borderRadius:10,border:`2px solid ${quizAnswers[qi]===oi?C.gold+"88":C.border}`,background:quizAnswers[qi]===oi?C.gold+"22":"transparent",color:quizAnswers[qi]===oi?C.gold:C.textMuted,fontSize:13,cursor:"pointer",fontFamily:"inherit",textAlign:"left",transition:"all 0.15s"}}>
                    {String.fromCharCode(65+oi)}. {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <Btn variant="gold" onClick={submitQuiz} disabled={Object.keys(quizAnswers).length<unit.quiz.length}>
            Submit Quiz ({Object.keys(quizAnswers).length}/{unit.quiz.length} answered)
          </Btn>
        </div>
      )}

      {step==="result"&&(
        <div style={{textAlign:"center",padding:"40px 20px"}}>
          <div style={{fontSize:64,marginBottom:16}}>{score>=80?"🎉":score>=60?"😊":"😔"}</div>
          <div style={{fontSize:28,fontWeight:800,color:score>=80?C.green:score>=60?C.gold:C.redSoft,marginBottom:8}}>{score}%</div>
          <div style={{fontSize:16,color:C.cream,marginBottom:6}}>{score>=80?"¡Excelente! You passed!":score>=60?"¡Bien! Almost there!":"Keep studying and try again!"}</div>
          <div style={{fontSize:13,color:C.textMuted,marginBottom:24}}>{score>=80?"+50 XP earned! Unit marked complete ✅":"You need 80% to complete this unit"}</div>
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:20,marginBottom:24,maxWidth:400,margin:"0 auto 24px"}}>
            {unit.quiz.map((q,i)=>{
              const userAns=quizAnswers[i];
              const correct=userAns===q.answer;
              return (
                <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${C.border}`,fontSize:13}}>
                  <span style={{color:C.textMuted}}>{i+1}. {q.q.slice(0,40)}…</span>
                  <span style={{color:correct?C.green:C.redSoft,fontWeight:700}}>{correct?"✓":`✗ ${q.options[q.answer]}`}</span>
                </div>
              );
            })}
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"center"}}>
            {score<80&&<Btn onClick={()=>{setStep("quiz");setQuizAnswers({});setQuizDone(false);}}>Try Again</Btn>}
            <Btn variant="ghost" onClick={()=>setView("lessons")}>Back to Lessons</Btn>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Flashcards ───────────────────────────────────────────────────────────────
function Flashcards({ progress, setProgress }) {
  const [deck, setDeck] = useState(() => [...VOCAB_BANK].sort(()=>Math.random()-0.5));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mode, setMode] = useState("es→en"); // es→en | en→es
  const [filter, setFilter] = useState("All");
  const [sessionStats, setSessionStats] = useState({easy:0,hard:0,got:0});

  const filtered = filter==="All" ? deck : deck.filter(w=>w.cat===filter);
  const card = filtered[idx % Math.max(filtered.length,1)];
  const cats = ["All",...new Set(VOCAB_BANK.map(w=>w.cat))];

  function rate(rating) {
    setSessionStats(p=>({...p,[rating]:p[rating]+1}));
    if(rating==="got"){
      setProgress(p=>({...p,wordsLearned:[...new Set([...(p.wordsLearned||[]),card.id])],xp:(p.xp||0)+2}));
    }
    setFlipped(false);
    setIdx(i=>(i+1)%Math.max(filtered.length,1));
  }

  if(!card) return <div style={{color:C.textMuted}}>No cards available.</div>;

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,flexWrap:"wrap",gap:12}}>
        <div><div style={{fontSize:22,fontWeight:800,color:C.cream}}>🃏 Flashcards</div><div style={{fontSize:13,color:C.textMuted,marginTop:4}}>{filtered.length} cards · Session: ✅{sessionStats.got} 😐{sessionStats.easy} ❌{sessionStats.hard}</div></div>
        <div style={{display:"flex",gap:8}}>
          <select value={mode} onChange={e=>setMode(e.target.value)} style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:8,padding:"7px 12px",color:C.text,fontSize:13}}>
            <option value="es→en">Spanish → English</option>
            <option value="en→es">English → Spanish</option>
          </select>
          <select value={filter} onChange={e=>{setFilter(e.target.value);setIdx(0);}} style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:8,padding:"7px 12px",color:C.text,fontSize:13}}>
            {cats.map(c=><option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Progress bar */}
      <ProgressBar value={idx} max={filtered.length} color={C.gold} height={6} />
      <div style={{fontSize:11,color:C.textDim,marginTop:4,marginBottom:20}}>{idx+1} / {filtered.length}</div>

      {/* Card */}
      <div onClick={()=>setFlipped(v=>!v)}
        style={{background:flipped?`linear-gradient(135deg,${C.surface},${C.surface2})`:`linear-gradient(135deg,${C.red}22,${C.surface})`,border:`2px solid ${flipped?C.gold+"44":C.red+"44"}`,borderRadius:20,padding:"60px 40px",textAlign:"center",cursor:"pointer",minHeight:240,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",marginBottom:20,transition:"all 0.2s"}}>
        <div style={{fontSize:11,color:C.textDim,marginBottom:16,textTransform:"uppercase",letterSpacing:"0.1em"}}>{flipped?"Answer":"Question"} — {mode}</div>
        <div style={{fontSize:36,fontWeight:800,color:flipped?C.gold:C.cream,marginBottom:12}}>
          {mode==="es→en" ? (flipped?card.en:card.es) : (flipped?card.es:card.en)}
        </div>
        {flipped&&(
          <div style={{fontSize:14,color:C.textMuted,fontStyle:"italic",marginTop:8,maxWidth:400}}>"{card.ex}"</div>
        )}
        {!flipped&&<div style={{fontSize:12,color:C.textDim,marginTop:16}}>Tap to reveal</div>}
      </div>

      {/* Rating buttons */}
      {flipped&&(
        <div style={{display:"flex",gap:12,justifyContent:"center"}}>
          <Btn variant="danger" onClick={()=>rate("hard")}>❌ Hard</Btn>
          <Btn variant="ghost" onClick={()=>rate("easy")}>😐 Easy</Btn>
          <Btn variant="success" onClick={()=>rate("got")}>✅ Got it! (+2 XP)</Btn>
        </div>
      )}
      {!flipped&&(
        <div style={{textAlign:"center"}}>
          <Btn variant="ghost" onClick={()=>setFlipped(true)}>Reveal Answer</Btn>
        </div>
      )}
    </div>
  );
}

// ─── Exercises ────────────────────────────────────────────────────────────────
function Exercises({ progress, setProgress }) {
  const [type, setType] = useState("translate");
  const [qIdx, setQIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState({correct:0,total:0});

  const EXERCISES = {
    translate:[
      {q:"Translate: 'Hello, how are you?'", a:"Hola, ¿cómo estás?", hint:"hola / cómo estás"},
      {q:"Translate: 'My name is...'", a:"me llamo", hint:"two words"},
      {q:"Translate: 'Thank you very much'", a:"muchas gracias", hint:"muchas / gracias"},
      {q:"Translate: 'Good morning'", a:"buenos días", hint:"buenos / días"},
      {q:"Translate: 'Where are you from?'", a:"¿de dónde eres?", hint:"de dónde / eres"},
      {q:"Translate: 'I am from...'", a:"soy de", hint:"soy / de"},
      {q:"Translate: 'Nice to meet you'", a:"mucho gusto", hint:"mucho / gusto"},
      {q:"Translate: 'See you tomorrow'", a:"hasta mañana", hint:"hasta / mañana"},
    ],
    fillblank:[
      {q:"Yo ___ Carlos. (I am Carlos)", a:"soy", hint:"form of SER for yo"},
      {q:"Ella ___ en Madrid. (She is in Madrid)", a:"está", hint:"form of ESTAR for ella"},
      {q:"___ libro es rojo. (The book is red)", a:"el", hint:"definite article - masculine"},
      {q:"Tengo ___ años. (I am 25 years old)", a:"veinticinco", hint:"number 25"},
      {q:"Hoy ___ lunes. (Today is Monday)", a:"es", hint:"form of SER for hoy"},
      {q:"¿___ te llamas? (What is your name?)", a:"cómo", hint:"question word - how"},
      {q:"Nosotros ___ amigos. (We are friends)", a:"somos", hint:"SER for nosotros"},
      {q:"La casa ___ grande. (The house is big)", a:"es", hint:"SER - permanent characteristic"},
    ],
    conjugate:[
      {q:"Conjugate SER for 'yo'", a:"soy", hint:"irregular"},
      {q:"Conjugate ESTAR for 'tú'", a:"estás", hint:"add accent"},
      {q:"Conjugate SER for 'ellos'", a:"son", hint:"plural"},
      {q:"Conjugate ESTAR for 'nosotros'", a:"estamos", hint:"-amos ending"},
      {q:"Conjugate SER for 'ella'", a:"es", hint:"3rd person singular"},
      {q:"Conjugate ESTAR for 'yo'", a:"estoy", hint:"irregular -oy ending"},
    ]
  };

  const questions = EXERCISES[type];
  const q = questions[qIdx % questions.length];

  function check() {
    const clean = answer.toLowerCase().trim().replace(/[¿¡]/g,"").replace(/[áàä]/g,"a").replace(/[éèë]/g,"e").replace(/[íìï]/g,"i").replace(/[óòö]/g,"o").replace(/[úùü]/g,"u").replace(/ñ/g,"n");
    const correct = q.a.toLowerCase().replace(/[¿¡]/g,"").replace(/[áàä]/g,"a").replace(/[éèë]/g,"e").replace(/[íìï]/g,"i").replace(/[óòö]/g,"o").replace(/[úùü]/g,"u").replace(/ñ/g,"n");
    const isCorrect = clean===correct || answer.toLowerCase().trim()===q.a.toLowerCase();
    setFeedback({correct:isCorrect, expected:q.a});
    setScore(p=>({correct:p.correct+(isCorrect?1:0),total:p.total+1}));
    if(isCorrect) setProgress(p=>({...p,xp:(p.xp||0)+5}));
  }

  function next() {
    setAnswer("");setFeedback(null);
    setQIdx(i=>(i+1)%questions.length);
  }

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,flexWrap:"wrap",gap:12}}>
        <div><div style={{fontSize:22,fontWeight:800,color:C.cream}}>💪 Exercises</div><div style={{fontSize:13,color:C.textMuted,marginTop:4}}>Score: {score.correct}/{score.total} correct</div></div>
        <div style={{display:"flex",gap:0,background:C.surface,borderRadius:10,padding:4,border:`1px solid ${C.border}`}}>
          {[["translate","Translate"],["fillblank","Fill Blank"],["conjugate","Conjugate"]].map(([id,label])=>(
            <button key={id} onClick={()=>{setType(id);setQIdx(0);setAnswer("");setFeedback(null);}} style={{padding:"7px 16px",borderRadius:8,border:"none",background:type===id?C.red+"33":"transparent",color:type===id?C.redSoft:C.textMuted,fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:type===id?700:400}}>{label}</button>
          ))}
        </div>
      </div>

      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:16,padding:32,marginBottom:16}}>
        <div style={{fontSize:12,color:C.textDim,marginBottom:12,textTransform:"uppercase",letterSpacing:"0.08em"}}>Question {(qIdx%questions.length)+1} of {questions.length}</div>
        <div style={{fontSize:18,fontWeight:700,color:C.cream,marginBottom:8}}>{q.q}</div>
        <div style={{fontSize:12,color:C.textDim,marginBottom:20}}>💡 Hint: {q.hint}</div>
        <input value={answer} onChange={e=>setAnswer(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!feedback&&check()}
          placeholder="Type your answer in Spanish…"
          disabled={!!feedback}
          style={{width:"100%",background:feedback?feedback.correct?"#27ae6022":"#c0392b22":C.surface2,border:`2px solid ${feedback?feedback.correct?C.green:C.redSoft:C.border}`,borderRadius:10,padding:"12px 16px",color:C.text,fontSize:16,outline:"none",marginBottom:16}} />

        {feedback&&(
          <div style={{padding:"12px 16px",borderRadius:10,background:feedback.correct?C.green+"22":"#c0392b22",border:`1px solid ${feedback.correct?C.green+"44":"#c0392b44"}`,marginBottom:16}}>
            <div style={{fontSize:15,fontWeight:700,color:feedback.correct?C.green:C.redSoft,marginBottom:4}}>
              {feedback.correct?"✅ ¡Correcto! +5 XP":"❌ Not quite"}
            </div>
            {!feedback.correct&&<div style={{fontSize:13,color:C.textMuted}}>Correct answer: <strong style={{color:C.gold}}>{feedback.expected}</strong></div>}
          </div>
        )}

        <div style={{display:"flex",gap:10}}>
          {!feedback?<Btn onClick={check} disabled={!answer.trim()}>Check Answer</Btn>:<Btn variant="gold" onClick={next}>Next Question →</Btn>}
        </div>
      </div>

      {score.total>0&&(
        <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:16}}>
          <div style={{fontSize:13,color:C.textMuted,marginBottom:8}}>Session Progress</div>
          <ProgressBar value={score.correct} max={Math.max(score.total,1)} color={C.green} />
          <div style={{fontSize:12,color:C.textDim,marginTop:6}}>{score.correct} correct out of {score.total} attempts ({Math.round((score.correct/Math.max(score.total,1))*100)}%)</div>
        </div>
      )}
    </div>
  );
}

// ─── Vocabulary Page ──────────────────────────────────────────────────────────
function VocabularyPage({ progress }) {
  const [search, setSearch] = useState("");
  const [fCat, setFCat] = useState("All");
  const [fLevel, setFLevel] = useState("All");
  const cats = ["All",...new Set(VOCAB_BANK.map(w=>w.cat))];

  const filtered = VOCAB_BANK.filter(w=>{
    const q=search.toLowerCase();
    return (!q||w.es.includes(q)||w.en.toLowerCase().includes(q))&&(fCat==="All"||w.cat===fCat)&&(fLevel==="All"||w.level===fLevel);
  });

  return (
    <div>
      <div style={{fontSize:22,fontWeight:800,color:C.cream,marginBottom:6}}>📚 Vocabulary Bank</div>
      <div style={{fontSize:13,color:C.textMuted,marginBottom:20}}>{VOCAB_BANK.length} words · {progress.wordsLearned?.length||0} learned</div>
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Search words…"
          style={{flex:1,minWidth:160,background:C.surface,border:`1px solid ${C.border}`,borderRadius:8,padding:"9px 14px",color:C.text,fontSize:14,outline:"none"}} />
        <select value={fCat} onChange={e=>setFCat(e.target.value)} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:8,padding:"9px 12px",color:C.text,fontSize:13,outline:"none"}}>
          {cats.map(c=><option key={c}>{c}</option>)}
        </select>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:12}}>
        {filtered.map(w=>{
          const learned = progress.wordsLearned?.includes(w.id);
          return (
            <div key={w.id} style={{background:learned?C.green+"11":C.surface,border:`1px solid ${learned?C.green+"33":C.border}`,borderRadius:12,padding:"14px 18px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                <div style={{fontSize:18,fontWeight:800,color:C.gold}}>{w.es}</div>
                <div style={{display:"flex",gap:6}}>
                  <Badge label={w.cat} color={C.textDim} />
                  {learned&&<Badge label="✅" color={C.green} />}
                </div>
              </div>
              <div style={{fontSize:14,color:C.cream,marginBottom:6}}>{w.en}</div>
              <div style={{fontSize:12,color:C.textDim,fontStyle:"italic"}}>"{w.ex}"</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── AI Tutor ─────────────────────────────────────────────────────────────────
function AITutor({ progress }) {
  const [messages, setMessages] = useState([
    {role:"assistant",content:"¡Hola! I'm your AI Spanish tutor 🇪🇸\n\nI can help you:\n• Explain grammar rules\n• Correct your Spanish sentences\n• Practice conversation\n• Answer vocabulary questions\n• Give you exercises\n\nYou're currently at **A1 level**. What would you like to practice today?"}
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef();
  useEffect(()=>endRef.current?.scrollIntoView({behavior:"smooth"}),[messages]);

  async function send() {
    if(!input.trim()||loading) return;
    const userMsg = {role:"user",content:input};
    setMessages(p=>[...p,userMsg]);
    setInput("");setLoading(true);

    const system = `You are SpanishFlow AI, a friendly and encouraging Spanish tutor for a complete beginner (CEFR A1 level).

The student has learned: ${progress.lessonsComplete?.length||0} lessons, ${progress.wordsLearned?.length||0} words.

Your role:
- Explain Spanish grammar clearly with examples
- Correct Spanish mistakes gently, showing the right form
- Respond in English unless student writes in Spanish
- If student writes Spanish, correct errors and encourage them
- Keep explanations simple and relevant to A1 level
- Use emoji to keep things friendly 🇪🇸
- Give practical examples the student can use immediately
- Reference CEFR levels when appropriate
- Be encouraging — learning a language takes time!

When correcting: show ❌ wrong and ✅ correct, then explain why.`;

    try {
      const r = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system,messages:[...messages,userMsg].map(m=>({role:m.role,content:m.content}))})
      });
      const data = await r.json();
      setMessages(p=>[...p,{role:"assistant",content:data.content?.[0]?.text||"Sorry, I couldn't respond. Please try again."}]);
    } catch(e) {
      setMessages(p=>[...p,{role:"assistant",content:"Connection error. Please check your internet and try again."}]);
    }
    setLoading(false);
  }

  const suggestions = ["How do I use SER vs ESTAR?","Correct this: Yo estar cansado","How do I count to 100?","Teach me family vocabulary","What is the difference between tú and usted?","How do I introduce myself in Spanish?"];

  return (
    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh-140px)"}}>
      <div style={{marginBottom:16}}>
        <div style={{fontSize:22,fontWeight:800,color:C.cream}}>🤖 AI Spanish Tutor</div>
        <div style={{fontSize:13,color:C.textMuted,marginTop:4}}>Powered by Claude · A1 level · Ask anything</div>
      </div>
      <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:14,marginBottom:14,minHeight:300}}>
        {messages.map((m,i)=>(
          <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",flexDirection:m.role==="user"?"row-reverse":"row"}}>
            <div style={{width:34,height:34,borderRadius:"50%",background:m.role==="user"?C.red+"44":"#1a3a2a",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{m.role==="user"?"👤":"🇪🇸"}</div>
            <div style={{maxWidth:"78%",background:m.role==="user"?C.surface2:C.surface,border:`1px solid ${m.role==="user"?C.border:"#2a5a3a"}`,borderRadius:14,padding:"12px 16px"}}>
              <div style={{fontSize:13,color:C.text,lineHeight:1.7,whiteSpace:"pre-wrap"}}>{m.content}</div>
            </div>
          </div>
        ))}
        {loading&&<div style={{display:"flex",gap:10}}><div style={{width:34,height:34,borderRadius:"50%",background:"#1a3a2a",display:"flex",alignItems:"center",justifyContent:"center"}}>🇪🇸</div><div style={{background:C.surface,border:"1px solid #2a5a3a",borderRadius:14,padding:"12px 16px",color:C.textMuted,fontSize:13}}>Thinking…</div></div>}
        <div ref={endRef} />
      </div>
      {messages.length<=1&&(
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:12}}>
          {suggestions.map((s,i)=><button key={i} onClick={()=>setInput(s)} style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:8,padding:"6px 12px",color:C.textMuted,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>{s}</button>)}
        </div>
      )}
      <div style={{display:"flex",gap:10}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&send()}
          placeholder="Ask about grammar, vocabulary, practice Spanish…"
          style={{flex:1,background:C.surface2,border:`1px solid ${C.border}`,borderRadius:10,padding:"12px 16px",color:C.text,fontSize:14,outline:"none"}} />
        <button onClick={send} disabled={loading||!input.trim()} style={{background:`linear-gradient(135deg,${C.red},${C.redLight})`,border:"none",borderRadius:10,padding:"12px 20px",color:"white",fontWeight:700,fontSize:14,cursor:loading||!input.trim()?"not-allowed":"pointer",opacity:loading||!input.trim()?0.5:1}}>Send</button>
      </div>
    </div>
  );
}

// ─── Progress Page ────────────────────────────────────────────────────────────
function ProgressPage({ progress }) {
  const levels = Object.entries(CURRICULUM);
  return (
    <div>
      <div style={{fontSize:22,fontWeight:800,color:C.cream,marginBottom:6}}>📊 My Progress</div>
      <div style={{fontSize:13,color:C.textMuted,marginBottom:24}}>Your Spanish learning journey</div>
      <div style={{display:"flex",gap:14,marginBottom:24,flexWrap:"wrap"}}>
        {[{label:"Total XP",value:progress.xp||0,color:C.gold},{label:"Words Learned",value:progress.wordsLearned?.length||0,color:C.blue},{label:"Lessons Done",value:progress.lessonsComplete?.length||0,color:C.green},{label:"Day Streak",value:progress.streak||0,color:C.redSoft}].map((s,i)=>(
          <div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"16px 20px",flex:1,minWidth:110,textAlign:"center"}}>
            <div style={{fontSize:22,fontWeight:800,color:s.color}}>{s.value}</div>
            <div style={{fontSize:11,color:C.textDim,marginTop:4}}>{s.label}</div>
          </div>
        ))}
      </div>
      {levels.map(([lvl,data])=>{
        const total = data.units.length;
        const done = data.units.filter(u=>progress.unitsComplete?.includes(u.id)).length;
        return (
          <div key={lvl} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:20,marginBottom:14}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
              <div style={{display:"flex",gap:10,alignItems:"center"}}>
                <div style={{width:36,height:36,borderRadius:9,background:data.color+"22",border:`2px solid ${data.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:data.color}}>{lvl}</div>
                <div style={{fontSize:14,fontWeight:700,color:C.cream}}>{data.label}</div>
              </div>
              <div style={{fontSize:13,color:C.textMuted}}>{done}/{total} units</div>
            </div>
            {total>0?<ProgressBar value={done} max={total} color={data.color} />:<div style={{fontSize:12,color:C.textDim}}>Not yet available</div>}
          </div>
        );
      })}
    </div>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────
const NAV = [
  {id:"dashboard",label:"Dashboard",icon:"🏠"},
  {id:"lessons",label:"Lessons",icon:"📖"},
  {id:"flashcards",label:"Flashcards",icon:"🃏"},
  {id:"exercises",label:"Exercises",icon:"💪"},
  {id:"vocabulary",label:"Vocabulary",icon:"📚"},
  {id:"ai",label:"AI Tutor",icon:"🤖"},
  {id:"progress",label:"Progress",icon:"📊"},
];

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("dashboard");
  const [authLoading, setAuthLoading] = useState(true);
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [progress, setProgress] = useState({xp:0,streak:0,wordsLearned:[],lessonsComplete:[],unitsComplete:[],levelsComplete:[]});

  useEffect(()=>{
    supabase.auth.getSession().then(({data:{session}})=>{
      if(session?.user){const u=session.user;setUser({email:u.email,name:u.user_metadata?.full_name||u.email.split("@")[0],id:u.id});}
      setAuthLoading(false);
    });
    const{data:{subscription}}=supabase.auth.onAuthStateChange((_,session)=>{
      if(session?.user){const u=session.user;setUser({email:u.email,name:u.user_metadata?.full_name||u.email.split("@")[0],id:u.id});}
      else setUser(null);
    });
    return()=>subscription.unsubscribe();
  },[]);

  // Load/save progress from localStorage
  useEffect(()=>{
    if(user){
      const saved = localStorage.getItem(`sf_progress_${user.id}`);
      if(saved) setProgress(JSON.parse(saved));
    }
  },[user?.id]);

  useEffect(()=>{
    if(user) localStorage.setItem(`sf_progress_${user.id}`, JSON.stringify(progress));
  },[progress,user?.id]);

  if(authLoading) return <div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🇪🇸</div><div style={{fontSize:16,color:C.textMuted}}>Loading SpanishFlow…</div></div></div>;
  if(!user) return <Login onLogin={setUser} />;

  return (
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",fontFamily:"'DM Sans',sans-serif",color:C.text}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');*{box-sizing:border-box;margin:0;padding:0;}::-webkit-scrollbar{width:4px;}::-webkit-scrollbar-thumb{background:${C.border};border-radius:2px;}input,select,textarea{outline:none;}button{cursor:pointer;}`}</style>

      {/* Sidebar */}
      <div style={{width:220,background:C.surface,borderRight:`1px solid ${C.border}`,display:"flex",flexDirection:"column",padding:"22px 0",flexShrink:0}}>
        <div style={{padding:"0 18px 22px",borderBottom:`1px solid ${C.border}`}}>
          <div style={{fontSize:22,fontWeight:800,color:C.cream}}>🇪🇸 SpanishFlow</div>
          <div style={{fontSize:11,color:C.textDim,marginTop:3}}>Personal Learning System</div>
        </div>
        {/* XP bar in sidebar */}
        <div style={{padding:"14px 18px",borderBottom:`1px solid ${C.border}`}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
            <span style={{fontSize:11,color:C.textDim}}>A1 Progress</span>
            <span style={{fontSize:11,color:C.gold,fontWeight:700}}>{progress.xp} XP</span>
          </div>
          <ProgressBar value={progress.xp} max={500} color={C.gold} height={6} />
        </div>
        <nav style={{flex:1,padding:"12px 10px"}}>
          {NAV.map(n=>(
            <button key={n.id} onClick={()=>{setView(n.id==="lessons"&&selectedUnit?"lesson":n.id);}}
              style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"10px 12px",borderRadius:9,marginBottom:3,cursor:"pointer",fontFamily:"inherit",fontSize:14,fontWeight:(view===n.id||view==="lesson"&&n.id==="lessons")?700:500,color:(view===n.id||view==="lesson"&&n.id==="lessons")?C.redSoft:C.textMuted,background:(view===n.id||view==="lesson"&&n.id==="lessons")?C.red+"22":"transparent",textAlign:"left",border:`1px solid ${(view===n.id||view==="lesson"&&n.id==="lessons")?C.red+"33":"transparent"}`}}>
              <span style={{fontSize:16}}>{n.icon}</span>{n.label}
            </button>
          ))}
        </nav>
        <div style={{padding:"14px 18px",borderTop:`1px solid ${C.border}`}}>
          <div style={{fontSize:13,fontWeight:600,color:C.cream,marginBottom:3}}>{user.name}</div>
          <div style={{fontSize:11,color:C.textDim,marginBottom:10}}>🔥 {progress.streak||0} day streak</div>
          <button onClick={()=>supabase.auth.signOut()} style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:8,padding:"6px 14px",color:C.textMuted,fontSize:12,width:"100%"}}>Sign Out</button>
        </div>
      </div>

      {/* Main content */}
      <div style={{flex:1,overflowY:"auto",padding:"28px 36px"}}>
        {view==="dashboard" && <Dashboard progress={progress} user={user} setView={setView} setSelectedUnit={setSelectedUnit} />}
        {view==="lessons" && <Lessons progress={progress} setProgress={setProgress} setView={setView} setSelectedUnit={setSelectedUnit} />}
        {view==="lesson" && <LessonViewer unit={selectedUnit} progress={progress} setProgress={setProgress} setView={setView} />}
        {view==="flashcards" && <Flashcards progress={progress} setProgress={setProgress} />}
        {view==="exercises" && <Exercises progress={progress} setProgress={setProgress} />}
        {view==="vocabulary" && <VocabularyPage progress={progress} />}
        {view==="ai" && <AITutor progress={progress} />}
        {view==="progress" && <ProgressPage progress={progress} />}
      </div>
    </div>
  );
}
