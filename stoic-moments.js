(function(w) {
  'use strict';
  const bank = {
  "marcus": [
    {
      "author": "marcus",
      "ref": "8.47",
      "en": "When you are grieved about anything external it is not the thing itself which afflicts you, but your judgment about it. This judgment it is in your power to efface.",
      "es": "Si te contristas por alguna cosa exterior, no es ella la que te conturba, sino el propio juicio formado acerca de la misma, si bien tienes en tu mano el abolirlo al instante.",
      "related": "E4",
      "practice": {
        "en": "A late reply is a fact. Where does the story of rejection begin?",
        "es": "Que la respuesta tarde es un hecho. ¿Dónde empieza la historia de que te rechazaron?"
      }
    },
    {
      "author": "marcus",
      "ref": "5.16",
      "en": "The character of your most frequent impressions will be the character of your mind.",
      "es": "Tu alma, o sea mente, será tal, ni más ni menos, cuales fueren las cosas en que frecuentemente pensares.",
      "related": "M14",
      "practice": {
        "en": "Thoughts keep arriving like water. Which one do you keep bringing back to shore?",
        "es": "Los pensamientos llegan como el agua. ¿Cuál sigues trayendo de vuelta a la orilla?"
      }
    },
    {
      "author": "marcus",
      "ref": "4.2",
      "en": "Let no action be done at random, nor otherwise than in complete accordance with the principles involved.",
      "es": "Ninguna obra se ha de ejecutar en vano, ni de otro modo que con una exacta atención y conformidad con las reglas del arte.",
      "related": "E26",
      "practice": {
        "en": "You can finish a task and still lose your temper. What second aim will you take into the room?",
        "es": "Puedes terminar una tarea y aun así perder la calma. ¿Qué segundo propósito llevarás contigo?"
      }
    },
    {
      "author": "marcus",
      "ref": "4.1",
      "en": "Even so a fire masters that which is cast upon it, and though a small flame would have been extinguished, your great blaze quickly makes the added fuel its own, consumes it, and grows mightier therefrom.",
      "es": "No de otra manera que cuando un vehemente fuego se apodera de la materia que encuentra o le arrojan, capaz de apagar otra pequeña luz, al instante se la convierte en sí mismo, y resuelve, y con esto mismo se propaga y crece.",
      "related": "E17",
      "practice": {
        "en": "A setback can feed a skill. Which skill could you practice while the plan is blocked?",
        "es": "Un contratiempo puede alimentar una habilidad. ¿Cuál podrías practicar mientras el plan esté detenido?"
      }
    },
    {
      "author": "marcus",
      "ref": "4.7",
      "en": "Suppress the thought; and the cry \"I am hurt!\" is gone. Suppress \"I am hurt!\" and you suppress the injury.",
      "es": "Echa de ti esa mal entendida opinión, y con eso no se incurre en la queja importuna de decir, he sido infamado, precávete de esto también y así se evita todo daño.",
      "related": "M8",
      "practice": {
        "en": "The first wave has passed. Are you keeping it alive by replaying the insult?",
        "es": "La primera ola ya pasó. ¿La mantienes viva al repetir el insulto en tu mente?"
      }
    },
    {
      "author": "marcus",
      "ref": "4.17",
      "en": "Order not your life as though you had ten thousand years to live. Fate hangs over you. While you live, while yet you may, be good.",
      "es": "Tú no cuentes como quien ha de vivir millares de años; tienes ya la muerte encima de ti; mientras tienes vida, mientras te lo permite la ocasión, procura hacerte bueno.",
      "related": "M14",
      "practice": {
        "en": "Imagine this hour floating downstream. Which good action should travel with it?",
        "es": "Imagina que esta hora se aleja río abajo. ¿Qué buena acción debería llevarse?"
      }
    },
    {
      "author": "marcus",
      "ref": "7.8",
      "en": "Be not troubled about the future. You will come to it, if need be, with the same power to reason, as you use upon your present business.",
      "es": "No te perturbe lo que vendrá después, porque si fuere necesario, tú le saldrás al encuentro armado de la misma razón de que ahora te vales para las cosas presentes.",
      "related": "S18",
      "practice": {
        "en": "Planning has an end point. What preparation today would let you put tomorrow’s worry down?",
        "es": "La preparación tiene un límite. ¿Qué puedes dejar listo hoy para soltar la preocupación de mañana?"
      }
    },
    {
      "author": "marcus",
      "ref": "4.11",
      "en": "Think not as your insulter judges or wishes you to judge: but see things as they truly are.",
      "es": "No mires las injurias por el lado que las ve quien te injuria, o por el lado que éste pretende que las veas, sino míralas como son realmente en sí mismas.",
      "related": "E12",
      "practice": {
        "en": "Try describing the other person’s words as a microphone would record them. What did you add?",
        "es": "Describe las palabras como las grabaría un micrófono. ¿Qué añadiste tú?"
      }
    },
    {
      "author": "marcus",
      "ref": "4.49",
      "en": "Be like a promontory against which the waves are always breaking. It stands fast, and stills the waters that rage around it.",
      "es": "Haz por ser semejante a un promontorio contra quien las olas de la mar se estrellan de continuo y él se mantiene inmóvil, mientras que ellas hinchadas caen y se adormecen alrededor.",
      "related": "M3",
      "practice": {
        "en": "The rock holds its ground and the fire turns obstacles into fuel. Which response fits today?",
        "es": "La roca se mantiene firme y el fuego convierte los obstáculos en combustible. ¿Qué respuesta te sirve hoy?"
      }
    },
    {
      "author": "marcus",
      "ref": "5.6",
      "en": "A third sort seem to be unconscious of their service. They are like the vine, which produces its clusters and is satisfied when it has yielded its proper fruit.",
      "es": "No falta otro que en cierto modo no sabe ni se acuerda del favor que hizo, sino que es muy semejante a la vid que produjo la uva, y dado ya una vez su fruto no pretende otra cosa.",
      "related": "S14",
      "practice": {
        "en": "Think of a favor you did quietly. What would change if you never mentioned it again?",
        "es": "Piensa en un favor que hiciste en silencio. ¿Qué cambiaría si nunca volvieras a mencionarlo?"
      }
    },
    {
      "author": "marcus",
      "ref": "6.6",
      "en": "The best revenge is not to copy him that wronged you.",
      "es": "El mejor modo de vengar la injuria es que no imites al que te la hizo.",
      "related": "M21",
      "practice": {
        "en": "If you copy the insult, who chose your conduct? Try a firm reply without the sting.",
        "es": "Si imitas el insulto, ¿quién eligió tu conducta? Ensaya una respuesta firme que no hiera."
      }
    },
    {
      "author": "marcus",
      "ref": "9.6",
      "en": "Be satisfied with your present opinion, if certain; with your present course of action, if social; with your present mood, if well pleased with all that comes upon you from without.",
      "es": "Bástale a uno el que presentemente tenga un juicio comprensivo de su deber el que haga la acción que tenga entre manos en bien de la sociedad, y el que su presente disposición de ánimo sea tal, que se contente con todo aquello que proviene de la primera causa del universo.",
      "related": "E20",
      "practice": {
        "en": "Which part of your role can you perform well in the next ten minutes?",
        "es": "¿Qué parte de tu papel puedes desempeñar bien en los próximos diez minutos?"
      }
    },
    {
      "author": "marcus",
      "ref": "4.8",
      "en": "What makes not a man worse than he was, makes not his life worse, nor hurts him without or within.",
      "es": "Todo aquello que no hace que un hombre sea en sí peor de lo que antes era; esto no empeora su vida ni le acarrea mengua alguna ni exterior, ni interiormente.",
      "related": "E6",
      "practice": {
        "en": "An obstacle can interrupt a plan. Which choice about your character is still open?",
        "es": "Un obstáculo puede interrumpir un plan. ¿Qué decisión sobre tu carácter sigue en tus manos?"
      }
    },
    {
      "author": "marcus",
      "ref": "4.24",
      "en": "Most things you say and do are not necessary. Have done with them, and you will be more at leisure and less perturbed. On every occasion, then, ask yourself the question, Is this thing not unnecessary?",
      "es": "Porque si uno supiese cercenar las más de aquellas cosas que los hombres decimos y hacemos no siendo necesarias, se hallaría más desocupado y con menor perturbación; de aquí se colige que es muy del caso reflexionar en cada una de las cosas, si alguna de ellas será o no una de las necesarias.",
      "related": "S1",
      "practice": {
        "en": "If you can name the destination, which item can you cross off today’s list?",
        "es": "Si puedes nombrar el destino, ¿qué tarea puedes tachar hoy de tu lista?"
      }
    },
    {
      "author": "marcus",
      "ref": "4.43",
      "en": "Time is a river, a violent torrent of things coming into being. Each one, as soon as it has appeared, is swept away: it is succeeded by another which is swept away in its turn.",
      "es": "El tiempo es como un río, y aun como un rápido torrente, que arrastra cuanto hay en el mundo; porque lo mismo es dejarse ver cada una de las cosas, que desaparecer precipitadamente, y sucederla otra, y también ser arrebatada con igual prontitud.",
      "related": "E18",
      "practice": {
        "en": "Picture yourself as a traveler. What would you care for differently if you knew you had to leave it here?",
        "es": "Imagínate de paso. ¿Qué cuidarías de otro modo si supieras que debes dejarlo aquí?"
      }
    },
    {
      "author": "marcus",
      "ref": "4.18",
      "en": "How much he gains in leisure who looks not to what his neighbours say, or do, or intend; but considers only how his own actions may be just and holy.",
      "es": "¡Cuánto tiempo libre y desocupado logra el que no se cuida de lo que dijo, hizo o pensó su vecino, sino que sólo tiene cuenta con lo que él mismo hace, para que todo esto sea una cosa justa y santa!",
      "related": "S12",
      "practice": {
        "en": "Move the spotlight from a colleague’s mistake to your next action. What needs correcting?",
        "es": "Aparta el foco del error de un compañero y dirige la luz a tu próxima acción. ¿Qué debes corregir?"
      }
    },
    {
      "author": "marcus",
      "ref": "10.16",
      "en": "Discourse no more of what a good man should be; but be one.",
      "es": "De hoy más, déjate absolutamente de disputar cuál conviene que sea un hombre bueno, sino procura ser tal en realidad.",
      "related": "E24",
      "practice": {
        "en": "A lesson becomes visible in its results. What would someone see you do differently today?",
        "es": "Una lección se reconoce por sus frutos. ¿Qué te verían hacer hoy de otra manera?"
      }
    },
    {
      "author": "marcus",
      "ref": "2.1",
      "en": "We are made by nature for mutual assistance, like the feet, the hands, the eyelids, the upper and lower rows of teeth.",
      "es": "Porque los hombres hemos nacido para ayudarnos mutuamente como lo hacen los pies, las manos, los párpados, los dos órdenes de dientes, el superior e inferior.",
      "related": "M24",
      "practice": {
        "en": "Which part of your climb would be safer with a second pair of hands?",
        "es": "¿En qué tramo de la subida te vendría bien otro par de manos?"
      }
    },
    {
      "author": "marcus",
      "ref": "4.3",
      "en": "Nowhere can a man find any retreat more quiet and more full of leisure than in his own soul.",
      "es": "En ninguna parte tiene el hombre un retiro más quieto ni más desocupado que dentro de su mismo espíritu.",
      "related": "E13",
      "practice": {
        "en": "Before answering a difficult message, take a short inward retreat. What looks different after the pause?",
        "es": "Antes de contestar un mensaje difícil, retírate un instante a tu interior. ¿Qué cambia tras la pausa?"
      }
    },
    {
      "author": "marcus",
      "ref": "5.1",
      "en": "In the morning, when you find yourself unwilling to rise, have this thought at hand: I arise to the proper business of man.",
      "es": "Por la mañana, cuando sintieses pereza al levantarte, ten luego a mano esta reflexión: «Yo me levanto para cumplir con los oficios propios de un hombre»",
      "related": "M20",
      "practice": {
        "en": "Who will benefit if you get up and do the first small part of your work?",
        "es": "¿A quién beneficia que te levantes y hagas la primera parte de tu trabajo?"
      }
    },
    {
      "author": "marcus",
      "ref": "6.54",
      "en": "What profits not the swarm profits not the bee.",
      "es": "Lo que no es bueno para el enjambre, tampoco es conducente para la abeja.",
      "related": "M17",
      "practice": {
        "en": "Would this shortcut still save time if everyone on the team used it?",
        "es": "¿Seguiría ahorrando tiempo este atajo si lo usara todo el equipo?"
      }
    },
    {
      "author": "marcus",
      "ref": "7.22",
      "en": "It is man's special business to love even those who err.",
      "es": "Es propio del hombre el amar aun a los que le ofendan.",
      "related": "S15",
      "practice": {
        "en": "What would it look like to hold someone accountable and still offer help?",
        "es": "¿Cómo pedirías a alguien que responda por sus actos sin dejar de ofrecerle ayuda?"
      }
    },
    {
      "author": "marcus",
      "ref": "9.5",
      "en": "Men are often unjust by omissions as well as by actions.",
      "es": "Muchas veces no sólo peca contra justicia el que nada hace, sino también el que hace algo.",
      "related": "M20",
      "practice": {
        "en": "Which small problem grows for everyone when each person walks past it?",
        "es": "¿Qué pequeño problema se agrava para todos cuando cada uno pasa de largo?"
      }
    },
    {
      "author": "marcus",
      "ref": "12.17",
      "en": "If a thing be not becoming, do it not; if not true, say it not.",
      "es": "En realidad todo tu deseo debería encaminarse a que no hicieses cosa a no ser que fuese decorosa, ni dijeses palabra a no ser que fuese verdadera.",
      "related": "S5",
      "practice": {
        "en": "Before repeating a rumor, which part could you honestly say you witnessed?",
        "es": "Antes de repetir un rumor, ¿qué parte puedes decir con honestidad que presenciaste?"
      }
    }
  ],
  "epictetus": [
    {
      "author": "epictetus",
      "ref": "1",
      "en": "There are things which are within our power, and there are things which are beyond our power. Within our power are opinion, aim, desire, aversion, and, in one word, whatever affairs are our own. Beyond our power are body, property, reputation, office, and, in one word, whatever are not properly our own affairs.",
      "es": "Hay ciertas cosas que dependen de nosotros mismos, como la opinión, la inclinación, los deseos, la aversión, y en una palabra, todas nuestras operaciones. Otras hay también que no dependen, como el cuerpo, las riquezas, la reputación, los imperios, y finalmente, todo aquello que no es de nuestra operación.",
      "related": "E20",
      "practice": {
        "en": "An actor can prepare a part without choosing the ending. What can you rehearse today?",
        "es": "Un actor puede preparar su papel sin elegir el desenlace. ¿Qué puedes ensayar hoy?"
      }
    },
    {
      "author": "epictetus",
      "ref": "14",
      "en": "Whoever then would be free, let him wish nothing, let him decline nothing, which depends on others.",
      "es": "Cualquiera, pues, que tenga deseo de ser libre de esta suerte, conviene que se acostumbre a no tener deseo ni aversión alguna de todo lo que depende del poder ajeno.",
      "related": "E19",
      "practice": {
        "en": "Whose approval are you waiting for as if it were a dish that must come your way?",
        "es": "¿La aprobación de quién esperas como si fuera un plato que tiene que llegar hasta ti?"
      }
    },
    {
      "author": "epictetus",
      "ref": "1",
      "en": "Now the things within our power are by nature free, unrestricted, unhindered; but those beyond our power are weak, dependent, restricted, alien.",
      "es": "Lo que depende de nosotros es libre por su naturaleza, y no puede ser impedido ni forzado de ningún hombre; y al contrario, lo que no depende de nosotros es servil, despreciable y sujeto al ajeno poder.",
      "related": "M8",
      "practice": {
        "en": "The waves belong to the sea. What would holding your ground mean in a hard conversation?",
        "es": "Las olas pertenecen al mar. ¿Qué significaría mantenerte firme en una conversación difícil?"
      }
    },
    {
      "author": "epictetus",
      "ref": "33",
      "en": "Begin by prescribing to yourself some character and demeanor, such as you may preserve both alone and in company.",
      "es": "Conviene que te prescribas una cierta manera de vivir o una ley que observes inviolablemente en cualquiera parte que puedas estar, sea conversando entre los hombres o retirado en tu vida privada.",
      "related": "S12",
      "practice": {
        "en": "Imagine the room empty. Which standard would you still follow?",
        "es": "Imagina la sala vacía. ¿Qué norma seguirías respetando?"
      }
    },
    {
      "author": "epictetus",
      "ref": "5",
      "en": "Men are disturbed not by things, but by the views which they take of things.",
      "es": "No son las cosas las que atormentan a los hombres, sino las opiniones que se tienen de ellas.",
      "related": "M7",
      "practice": {
        "en": "Two people heard the same remark. What interpretation could make one angry and the other curious?",
        "es": "Dos personas oyeron lo mismo. ¿Qué interpretación podría enfadar a una y despertar la curiosidad de la otra?"
      }
    },
    {
      "author": "epictetus",
      "ref": "13",
      "en": "If you would improve, be content to be thought foolish and dull with regard to externals.",
      "es": "No se te dé nada de que el pueblo te tenga por extravagante porque desprecias las cosas exteriores.",
      "related": "E24",
      "practice": {
        "en": "Speaking slowly can feel awkward. What result would show that the practice is working?",
        "es": "Hablar despacio puede resultar incómodo. ¿Qué resultado te indicaría que la práctica funciona?"
      }
    },
    {
      "author": "epictetus",
      "ref": "9",
      "en": "Sickness is an impediment to the body, but not to the will unless itself pleases.",
      "es": "La enfermedad es un impedimento del cuerpo, no de la voluntad.",
      "related": "M24",
      "practice": {
        "en": "If the climb is harder today, what kind of help would let you do your part?",
        "es": "Si hoy la subida cuesta más, ¿qué ayuda te permitiría cumplir tu parte?"
      }
    },
    {
      "author": "epictetus",
      "ref": "1",
      "en": "And then examine it by those rules which you have; and first and chiefly by this: whether it concerns the things which are within our own power or those which are not; and if it concerns anything beyond our power, be prepared to say that it is nothing to you.",
      "es": "Luego que hayas hecho esta reflexión, examina el objeto por las reglas que ya tienes para ello. Considera si es cosa que depende de ti; porque si no depende, dirás que no te toca.",
      "related": "M0",
      "practice": {
        "en": "Draw a line between what happened and your verdict about it. Which side can you revise?",
        "es": "Traza una línea entre lo ocurrido y tu juicio. ¿Qué lado puedes revisar?"
      }
    },
    {
      "author": "epictetus",
      "ref": "46",
      "en": "Thus, at an entertainment, do not discourse how people ought to eat, but eat as you ought.",
      "es": "Cuando se está en un banquete no es ocasión de hablar de comer con crianza, se debe comer con crianza sin decirlo.",
      "related": "M16",
      "practice": {
        "en": "At your next meal or meeting, what could you demonstrate without explaining it?",
        "es": "En tu próxima comida o reunión, ¿qué podrías demostrar sin explicarlo?"
      }
    },
    {
      "author": "epictetus",
      "ref": "11",
      "en": "Never say of anything, “I have lost it,” but, “I have restored it.”",
      "es": "Nunca digas que has perdido alguna cosa, sino siempre di que la has restituido.",
      "related": "E18",
      "practice": {
        "en": "What have you borrowed from life that deserves better care while it is here?",
        "es": "¿Qué te ha prestado la vida que merece más cuidado mientras esté contigo?"
      }
    },
    {
      "author": "epictetus",
      "ref": "38",
      "en": "As in walking you take care not to tread upon a nail, or turn your foot, so likewise take care not to hurt the ruling faculty of your mind.",
      "es": "Cuando te paseas reparas en no caminar sobre los clavos que se encuentran en tu camino. Así en la vida has de tener cuidado que la parte superior de tu alma no sea ofendida por algunas pasiones brutales o por algunas falsas opiniones.",
      "related": "E13",
      "practice": {
        "en": "A pause is like watching your step. What mental trap would it help you avoid today?",
        "es": "Una pausa es como mirar dónde pisas. ¿Qué trampa mental te ayudaría a evitar hoy?"
      }
    },
    {
      "author": "epictetus",
      "ref": "39",
      "en": "The body is to everyone the proper measure of its possessions, as the foot is of the shoe.",
      "es": "El cuerpo debe ser la medida de las riquezas como el pie es la medida del zapato.",
      "related": "S16",
      "practice": {
        "en": "A shoe can be too big to walk in. When does owning more make a simple task harder?",
        "es": "Un zapato demasiado grande dificulta caminar. ¿Cuándo tener más te complica una tarea sencilla?"
      }
    },
    {
      "author": "epictetus",
      "ref": "20",
      "en": "Remember that it is not he who gives abuse or blows, who affronts, but the view we take of these things as insulting.",
      "es": "Acuérdate que no te ofende el que te injuria, ni el que te golpea, sino la opinión que has concebido.",
      "related": "M10",
      "practice": {
        "en": "An insult invites you to imitate it. How would you decline that invitation?",
        "es": "Un insulto te invita a imitarlo. ¿Cómo rechazarías esa invitación?"
      }
    },
    {
      "author": "epictetus",
      "ref": "34",
      "en": "Let the affair wait your leisure, and procure yourself some delay.",
      "es": "Mira desde luego que no dejes arrebatarte de esta idea y examínala en ti mismo y toma tiempo de hacer reflexión sobre ella.",
      "related": "E10",
      "practice": {
        "en": "What promise sounds irresistible now but deserves a second look tomorrow?",
        "es": "¿Qué promesa suena irresistible ahora y merece otra mirada mañana?"
      }
    },
    {
      "author": "epictetus",
      "ref": "50",
      "en": "How long, then, will you delay to demand of yourself the noblest improvements, and in no instance to transgress the judgments of reason?",
      "es": "¿Hasta cuándo dilatas el aplicarte a estas cosas y a poner en práctica estas excelentes instrucciones?",
      "related": "E8",
      "practice": {
        "en": "Pick one principle you have explained recently. Where could you put it into practice before tonight?",
        "es": "Elige un principio que hayas explicado hace poco. ¿Dónde podrías practicarlo antes de esta noche?"
      }
    },
    {
      "author": "epictetus",
      "ref": "8",
      "en": "Demand not that events should happen as you wish; but wish them to happen as they do happen, and you will go on well.",
      "es": "Nunca pidas que las cosas se hagan como quieres; mas procura quererlas como ellas se hacen. Por este medio todo te sucederá como lo deseas.",
      "related": "M6",
      "practice": {
        "en": "A change of plans is already here. What useful choice becomes visible once you accept the change?",
        "es": "El cambio de planes ya ocurrió. ¿Qué opción útil aparece cuando aceptas el cambio?"
      }
    },
    {
      "author": "epictetus",
      "ref": "4",
      "en": "When you set about any action, remind yourself of what nature the action is.",
      "es": "Antes de emprender alguna obra examínala muy bien.",
      "related": "E26",
      "practice": {
        "en": "What inconvenience can you anticipate before leaving home, and how do you want to meet it?",
        "es": "¿Qué inconveniente puedes prever antes de salir de casa y cómo quieres afrontarlo?"
      }
    },
    {
      "author": "epictetus",
      "ref": "10",
      "en": "Upon every accident, remember to turn toward yourself and inquire what faculty you have for its use.",
      "es": "En todo lo que te sucediere, considera en ti mismo el medio que tienes de defenderte.",
      "related": "M3",
      "practice": {
        "en": "What could a delay feed instead of frustration? Name one skill you can practice while waiting.",
        "es": "¿Qué podría alimentar un retraso en lugar de la frustración? Nombra una habilidad que puedas practicar mientras esperas."
      }
    },
    {
      "author": "epictetus",
      "ref": "11",
      "en": "While he permits you to possess it, hold it as something not your own, as do travelers at an inn.",
      "es": "Por lo cual conviene que mientras la tienes a tu disposición, la tengas por extraña, no haciendo más caso de ella que el caminante hace de las posadas en que aloja.",
      "related": "E9",
      "practice": {
        "en": "A traveler takes care of a room and returns the key. What are you holding too tightly?",
        "es": "Quien viaja cuida su habitación y devuelve la llave. ¿Qué estás sujetando con demasiada fuerza?"
      }
    },
    {
      "author": "epictetus",
      "ref": "15",
      "en": "Remember that you must behave as at a banquet.",
      "es": "Acuérdate que debes comportarte en la vida como en un banquete.",
      "related": "E11",
      "practice": {
        "en": "At a crowded table, what is a fair share? Apply the same measure to speaking time in a meeting.",
        "es": "En una mesa llena, ¿qué porción es justa? Aplica la misma medida al tiempo que hablas en una reunión."
      }
    },
    {
      "author": "epictetus",
      "ref": "17",
      "en": "Remember that you are an actor in a drama of such sort as the Author chooses—if short, then in a short one; if long, then in a long one.",
      "es": "Acuérdate que conviene que representes la parte que te ha querido dar el autor de la comedia. Si es corto tu papel, represéntale corto; y si largo, represéntale largo.",
      "related": "M17",
      "practice": {
        "en": "You cannot play every part. Which cue does a teammate need from you?",
        "es": "No puedes interpretar todos los papeles. ¿Qué señal necesita de ti un compañero?"
      }
    },
    {
      "author": "epictetus",
      "ref": "20",
      "en": "When, therefore, anyone provokes you, be assured that it is your own opinion which provokes you.",
      "es": "Cuando alguno, pues, sea causa de que hayas encolerizado, sabe que no es él, sino tu opinión, la que te irrita.",
      "related": "E27",
      "practice": {
        "en": "What question could replace the first angry sentence you were about to say?",
        "es": "¿Qué pregunta podría sustituir la primera frase de enojo que ibas a decir?"
      }
    },
    {
      "author": "epictetus",
      "ref": "25",
      "en": "You are unjust, then, and unreasonable if you are unwilling to pay the price for which these things are sold, and would have them for nothing.",
      "es": "Sería en verdad injusto e insaciable todo junto, querer tener de balde estos bienes y sin comprarlos al precio que ellos cuestan.",
      "related": "E25",
      "practice": {
        "en": "The buyer gets the lettuce and the other person keeps the coin. What did you keep by saying no?",
        "es": "Quien compra recibe la lechuga y quien se abstiene conserva la moneda. ¿Qué conservaste al decir que no?"
      }
    },
    {
      "author": "epictetus",
      "ref": "46",
      "en": "Never proclaim yourself a philosopher, nor make much talk among the ignorant about your principles, but show them by actions.",
      "es": "En cualquiera parte que estés no digas nunca que eres filósofo ni te pongas a hablar delante de ignorantes de las máximas que sigues; haz solamente lo que ellas te ordenan.",
      "related": "E24",
      "practice": {
        "en": "A sheep turns grass into wool. What visible change would show that you digested yesterday’s lesson?",
        "es": "La oveja convierte la hierba en lana. ¿Qué cambio visible indicaría que asimilaste la lección de ayer?"
      }
    }
  ],
  "seneca": [
    {
      "author": "seneca",
      "ref": "",
      "adapt": true,
      "en": "Hardship reveals the strength that comfort keeps hidden.",
      "es": "La dificultad revela la fuerza que la comodidad mantiene escondida.",
      "related": "M3",
      "practice": {
        "en": "Think of a recent setback as fuel. Which strength did it force you to use?",
        "es": "Piensa en un contratiempo reciente como combustible. ¿Qué fortaleza te obligó a usar?"
      }
    },
    {
      "author": "seneca",
      "ref": "",
      "adapt": true,
      "en": "Do not expect a life without problems. Learn how to get through them better.",
      "es": "No esperes una vida sin problemas; aprende a atravesarlos mejor.",
      "related": "M8",
      "practice": {
        "en": "A wave can wash over a rock without moving it. What part of your routine could stay steady today?",
        "es": "Una ola puede cubrir una roca sin moverla. ¿Qué parte de tu rutina podría seguir firme hoy?"
      }
    },
    {
      "author": "seneca",
      "ref": "1",
      "en": "But as long as we wander at random, not following any guide except the shouts and discordant clamours of those who invite us to proceed in different directions, our short life will be wasted in useless roamings, even if we labour both day and night to get a good understanding.",
      "es": "Todo el tiempo que andamos vagando, sin llevar otra guía más que el estruendo y vocería de los distraídos que nos llama a diversas acciones, se consume entre errores nuestra vida, que es breve, cuando de día y de noche se ocupa en buenas obras.",
      "related": "S1",
      "practice": {
        "en": "Where would the next half hour take you if you chose its direction yourself?",
        "es": "¿Adónde te llevaría la próxima media hora si tú eligieras el rumbo?"
      }
    },
    {
      "author": "seneca",
      "ref": "",
      "adapt": true,
      "en": "Practice staying calm before you need to be calm.",
      "es": "La calma se entrena antes de necesitarla.",
      "related": "S18",
      "practice": {
        "en": "A calm moment is a rehearsal. What sentence could you practice before the next difficult conversation?",
        "es": "Un momento de calma sirve de ensayo. ¿Qué frase podrías practicar antes de la próxima conversación difícil?"
      }
    },
    {
      "author": "seneca",
      "ref": "20",
      "en": "Whatever I may possess, I will neither hoard it greedily nor squander it recklessly.",
      "es": "Todo lo que yo tuviere, ni lo guardaré con escasez ni lo derramaré con prodigalidad.",
      "related": "E11",
      "practice": {
        "en": "Like a shoe, a budget needs to fit its owner. What would enough look like for you this month?",
        "es": "Al igual que un zapato, un presupuesto debe ajustarse a quien lo usa. ¿Qué sería suficiente para ti este mes?"
      }
    },
    {
      "author": "seneca",
      "ref": "26",
      "en": "No general ever trusts so implicitly is the maintenance of peace as not to make himself ready for a war, which, though it may not actually be waged, has nevertheless been declared.",
      "es": "El capitán general jamás confía tanto de la paz, que no se prevenga para la guerra: que si ésta no se hace, está por lo menos intimada.",
      "related": "M6",
      "practice": {
        "en": "Which backup plan would help you meet tomorrow without spending all evening worrying?",
        "es": "¿Qué plan alternativo te ayudaría a afrontar el mañana sin pasar la noche preocupado?"
      }
    },
    {
      "author": "seneca",
      "ref": "26",
      "en": "Riches are slaves in the house of a wise man, but masters in that of a fool.",
      "es": "Que las riquezas que tuviere el sabio estarán en esclavitud, y las que tuviese el ignorante en imperio.",
      "related": "S11",
      "practice": {
        "en": "If money works for you, what job have you given it? Which purchase puts you to work for it instead?",
        "es": "Si el dinero trabaja para ti, ¿qué tarea le diste? ¿Qué compra te pone a trabajar para él?"
      }
    },
    {
      "author": "seneca",
      "ref": "1",
      "en": "We must therefore first define clearly what it is at which we aim.",
      "es": "Ante todas cosas, pues, hemos de proponer cuál es la que apetecemos.",
      "related": "S2",
      "practice": {
        "en": "A crowded road can still lead away from your goal. Which invitation is taking you off course?",
        "es": "Un camino concurrido también puede alejarte de tu meta. ¿Qué invitación te está desviando?"
      }
    },
    {
      "author": "seneca",
      "ref": "",
      "adapt": true,
      "en": "Do not turn a future possibility into present suffering.",
      "es": "No conviertas una posibilidad futura en sufrimiento presente.",
      "related": "M6",
      "practice": {
        "en": "What difficulty are you living through twice by imagining it today?",
        "es": "¿Qué dificultad estás viviendo dos veces al imaginarla hoy?"
      }
    },
    {
      "author": "seneca",
      "ref": "9",
      "en": "Do you ask what I seek from virtue? I answer, Herself: for she has nothing better; she is her own reward.",
      "es": "¿Pregúntasme qué pido a la virtud?; pido la misma virtud, porque ella no tiene otra cosa que sea mejor, y es la paga de sí misma.",
      "related": "S7",
      "practice": {
        "en": "The farmer sows grain and gets flowers too. Which part of your work is the crop, and which is the bonus?",
        "es": "El agricultor siembra trigo y también obtiene flores. ¿Qué parte de tu trabajo es la cosecha y cuál es el regalo?"
      }
    },
    {
      "author": "seneca",
      "ref": "3",
      "en": "Let us seek for some blessing, which does not merely look fine, but is sound and good throughout alike, and most beautiful in the parts which are least seen.",
      "es": "Busquemos algo que sea bueno, no en la apariencia, sino sólido y macizo, y en la parte interior hermoso.",
      "related": "M18",
      "practice": {
        "en": "When the noise dies down, what quality do you notice in yourself that others rarely see?",
        "es": "Cuando cesa el ruido, ¿qué cualidad reconoces en ti que los demás pocas veces ven?"
      }
    },
    {
      "author": "seneca",
      "ref": "",
      "adapt": true,
      "en": "Whoever keeps putting things off also puts off living.",
      "es": "Quien vive aplazando también aplaza su propia vida.",
      "related": "E14",
      "practice": {
        "en": "Which five-minute action would turn a plan for someday into something you began today?",
        "es": "¿Qué acción de cinco minutos convertiría un plan para algún día en algo que empezaste hoy?"
      }
    },
    {
      "author": "seneca",
      "ref": "20",
      "en": "Men deserve praise for engaging in profitable studies, even though they stop short of producing any results.",
      "es": "El tratar de estudios saludables premio merece, aunque no llegue a conseguirse el efecto.",
      "related": "E24",
      "practice": {
        "en": "What did you learn from an unsuccessful attempt that you could demonstrate on the next one?",
        "es": "¿Qué aprendiste de un intento fallido que podrías demostrar en el próximo?"
      }
    },
    {
      "author": "seneca",
      "ref": "6",
      "en": "The happy man, therefore, is he who can make a right judgment in all things: he is happy who in his present circumstances, whatever they may be, is satisfied and on friendly terms with the conditions of his life.",
      "es": "Será, pues, bienaventurado el que es su juicio recto, y el que se contentare con lo que posee, teniendo amistad con su estado, y aquel a quien la razón guiare en sus acciones.",
      "related": "S0",
      "practice": {
        "en": "Which condition for happiness have you accepted without testing whether it matters to you?",
        "es": "¿Qué condición para ser feliz has aceptado sin comprobar si de verdad te importa?"
      }
    },
    {
      "author": "seneca",
      "ref": "26",
      "en": "A wise man never thinks so much about poverty as when he is surrounded by riches.",
      "es": "El sabio, cuando se halla en medio de las riquezas, medita más en la pobreza.",
      "related": "E18",
      "practice": {
        "en": "Picture returning the key to a place you love. What would you appreciate before leaving?",
        "es": "Imagina que devuelves la llave de un lugar que amas. ¿Qué apreciarías antes de irte?"
      }
    },
    {
      "author": "seneca",
      "ref": "2",
      "en": "Let us therefore inquire, not what is most commonly done, but what is best for us to do.",
      "es": "Busquemos lo que se hizo bien, y no lo que está más usado.",
      "related": "M13",
      "practice": {
        "en": "Which urgent demand would disappear if you asked what good it actually does?",
        "es": "¿Qué exigencia urgente desaparecería si preguntaras qué bien hace en realidad?"
      }
    },
    {
      "author": "seneca",
      "ref": "20",
      "en": "I will do nothing because of public opinion, but everything because of conscience.",
      "es": "No haré cosa alguna por la opinión, harélas todas por la conciencia.",
      "related": "S14",
      "practice": {
        "en": "If your good deed stayed buried like treasure, would you still choose to do it?",
        "es": "Si tu buena acción quedara enterrada como un tesoro, ¿aun así la harías?"
      }
    },
    {
      "author": "seneca",
      "ref": "I.3",
      "adapt": true,
      "en": "It is not that we have too little time, but that we waste a great deal of it.",
      "es": "No es que tengamos poco tiempo, sino que desperdiciamos mucho.",
      "related": "S2",
      "practice": {
        "en": "Which detour filled your day yesterday? What would you put in its place today?",
        "es": "¿Qué desvío llenó tu día ayer? ¿Qué pondrías hoy en su lugar?"
      }
    },
    {
      "author": "seneca",
      "ref": "",
      "adapt": true,
      "en": "Hardship strengthens a mind that learns to respond with discipline.",
      "es": "La dificultad fortalece una mente que aprende a responder con disciplina.",
      "related": "M24",
      "practice": {
        "en": "Strength can include asking for help. Who could help you clear the wall you are facing?",
        "es": "La fortaleza también permite pedir ayuda. ¿Quién podría ayudarte a superar el muro que tienes delante?"
      }
    },
    {
      "author": "seneca",
      "ref": "LXXI.3",
      "adapt": true,
      "en": "No wind helps someone who does not know where to aim their efforts.",
      "es": "Ningún viento ayuda a quien no sabe hacia dónde dirige su esfuerzo.",
      "related": "S1",
      "practice": {
        "en": "A favorable wind is useful only after you choose a port. What would count as arriving this week?",
        "es": "El viento favorable sirve cuando eliges puerto. ¿Qué significaría llegar esta semana?"
      }
    },
    {
      "author": "seneca",
      "ref": "5",
      "en": "For no one can be styled happy who is beyond the influence of truth.",
      "es": "Y ninguno que estuviere apartado de la verdad se podrá llamar bienaventurado.",
      "related": "M7",
      "practice": {
        "en": "Describe one problem without guessing anyone’s motives. How does that change the next step?",
        "es": "Describe un problema sin adivinar las intenciones de nadie. ¿Cómo cambia el próximo paso?"
      }
    },
    {
      "author": "seneca",
      "ref": "24",
      "en": "Wherever there is a human being, there is an opportunity for a benefit.",
      "es": "Dondequiera que hay hombre, hay lugar de hacer beneficio.",
      "related": "S13",
      "practice": {
        "en": "Ask one person what would actually help before offering a solution. What did you learn?",
        "es": "Pregunta a alguien qué le ayudaría antes de ofrecerle una solución. ¿Qué aprendiste?"
      }
    },
    {
      "author": "seneca",
      "ref": "",
      "adapt": true,
      "en": "Self-control is worth more than a hasty reaction.",
      "es": "El dominio de uno mismo vale más que reaccionar con prisa.",
      "related": "E13",
      "practice": {
        "en": "Treat the first reply as a draft. Which words would you remove before sending it?",
        "es": "Trata la primera respuesta como un borrador. ¿Qué palabras quitarías antes de enviarla?"
      }
    },
    {
      "author": "seneca",
      "ref": "",
      "adapt": true,
      "en": "A prepared mind can tell the difference between the event, its interpretation, and the action to take.",
      "es": "Una mente preparada distingue el hecho, la interpretación y la acción.",
      "related": "S17",
      "practice": {
        "en": "A reserve gives you time to think. Which risk deserves preparation and which can wait?",
        "es": "Una reserva te da tiempo para pensar. ¿Qué riesgo merece preparación y cuál puede esperar?"
      }
    }
  ],
  "caesar": [
    {
      "author": "caesar",
      "ref": "III.18.6",
      "en": "In most cases men willingly believe what they wish.",
      "es": "De ordinario los hombres creen fácilmente lo que desean.",
      "related": "S5",
      "practice": {
        "en": "What evidence would make you reconsider the explanation you want to believe?",
        "es": "¿Qué prueba te haría reconsiderar la explicación que deseas creer?"
      }
    },
    {
      "author": "caesar",
      "ref": "VI.30.2",
      "en": "Fortune accomplishes much, not only in other matters, but also in the art of war.",
      "es": "En todo vale mucho la fortuna, y más en la guerra.",
      "related": "E0",
      "practice": {
        "en": "Which part of your plan depends on conditions you cannot control?",
        "es": "¿Qué parte de tu plan depende de condiciones que no puedes controlar?"
      }
    },
    {
      "author": "caesar",
      "ref": "I.72.2",
      "adapt": true,
      "en": "Why lose some of his own men, even in a battle that was going his way?",
      "es": "¿Por qué perder a algunos de los suyos, incluso en una batalla favorable?",
      "related": "M20",
      "practice": {
        "en": "What would you risk by pushing for a better number when the shift is already stable?",
        "es": "¿Qué pondrías en riesgo al exigir mejores cifras cuando el turno ya está estable?"
      }
    },
    {
      "author": "caesar",
      "ref": "IX.7C.1",
      "adapt": true,
      "en": "Let this be our new way of winning: let us arm ourselves with mercy and generosity.",
      "es": "Que esta sea nuestra nueva manera de vencer: armarnos de misericordia y generosidad.",
      "related": "M10",
      "practice": {
        "en": "How could you address a mistake privately and still make the next action clear?",
        "es": "¿Cómo podrías corregir un error en privado y dejar claro el siguiente paso?"
      }
    },
    {
      "author": "caesar",
      "ref": "I.85",
      "adapt": true,
      "en": "Even though the situation, place, and time favored him, he had chosen to avoid battle to keep the possibility of peace open.",
      "es": "Aun cuando la situación, el lugar y el momento le eran favorables, había preferido evitar el combate para dejar abierta la posibilidad de la paz.",
      "related": "E13",
      "practice": {
        "en": "When would leaving room for a later decision be better than forcing a decision now?",
        "es": "¿Cuándo sería preferible dejar abierta una decisión en vez de forzarla ahora?"
      }
    }
  ],
  "machiavelli": [
    {
      "author": "machiavelli",
      "ref": "15",
      "en": "It appears to me more appropriate to follow up the real truth of the matter than the imagination of it.",
      "es": "Prefiero decir la verdad como es a como nos imaginamos que es.",
      "related": "P3",
      "practice": {
        "en": "A polished report can hide a missed deadline. Which fact would you check yourself?",
        "es": "Un informe impecable puede ocultar un retraso. ¿Qué dato comprobarías personalmente?"
      }
    },
    {
      "author": "machiavelli",
      "ref": "17",
      "en": "It is much safer to be feared than loved, when, of the two, either must be dispensed with.",
      "es": "Es mucho más seguro ser temido que amado, en el caso de que falte una de las dos cosas.",
      "related": "P9",
      "practice": {
        "en": "If people fear the person in charge, which warnings might never reach that person?",
        "es": "Si la gente teme a quien dirige, ¿qué advertencias podrían no llegarle nunca?"
      }
    },
    {
      "author": "machiavelli",
      "ref": "18",
      "en": "Therefore, it is necessary to be a fox to discover the snares and a lion to terrify the wolves.",
      "es": "Hay que ser zorra para conocer las trampas y león para hacer escapar a los lobos.",
      "related": "M23",
      "practice": {
        "en": "The fox spots danger and the lion can confront it. What line would you refuse to cross even to win?",
        "es": "La zorra detecta el peligro y el león puede enfrentarlo. ¿Qué límite te negarías a cruzar incluso para ganar?"
      }
    },
    {
      "author": "machiavelli",
      "ref": "18",
      "en": "Every one sees what you appear to be, few really know what you are.",
      "es": "Cada uno verá lo que pareces, pero pocos sabrán quién eres.",
      "related": "S12",
      "practice": {
        "en": "Which part of your reputation would survive if someone watched you when you thought you were alone?",
        "es": "¿Qué parte de tu reputación se mantendría si alguien te observara cuando crees estar a solas?"
      }
    },
    {
      "author": "machiavelli",
      "ref": "22",
      "en": "And the first opinion which one forms of a prince, and of his understanding, is by observing the men he has around him.",
      "es": "Lo que mejor demuestra el juicio y el entendimiento del príncipe es advertir de qué clase de gentes se rodea.",
      "related": "P9",
      "practice": {
        "en": "Look around the table. Who has enough trust to tell the leader that the plan is failing?",
        "es": "Mira alrededor de la mesa. ¿Quién tiene suficiente confianza para decirle al líder que el plan falla?"
      }
    },
    {
      "author": "machiavelli",
      "ref": "25",
      "en": "I hold it to be true that Fortune is the arbiter of one-half of our actions, but that she still leaves us to direct the other half, or perhaps a little less.",
      "es": "Me atrevo a aventurar el juicio de que si de la fortuna depende la mitad de nuestros actos, los hombres dirigimos cuando menos la otra mitad.",
      "related": "E0",
      "practice": {
        "en": "When luck changes, what decision is still yours to make?",
        "es": "Cuando cambia la suerte, ¿qué decisión sigue en tus manos?"
      }
    },
    {
      "author": "machiavelli",
      "ref": "6",
      "adapt": true,
      "en": "Few things are as difficult to undertake, as uncertain in their outcome, and as dangerous to carry through as establishing a new order.",
      "es": "Pocas cosas son tan difíciles de emprender, tan inciertas en su resultado y tan peligrosas de conducir como establecer un nuevo orden.",
      "related": "P7",
      "practice": {
        "en": "Who pays the immediate cost of a change whose benefits come later?",
        "es": "¿Quién paga el costo inmediato de un cambio cuyos beneficios llegarán después?"
      }
    },
    {
      "author": "machiavelli",
      "ref": "6",
      "en": "The innovator has for enemies all those who have done well under the old conditions, and lukewarm defenders in those who may do well under the new.",
      "es": "El legislador tiene por enemigos a cuantos vivían como el pez en el agua con el régimen anterior, y sólo encuentra timidos defensores entre los favorecidos con el nuevo régimen.",
      "related": "M20",
      "practice": {
        "en": "What would make a new policy work for the entire team, including those who lose an advantage?",
        "es": "¿Qué haría útil una norma nueva para todo el equipo, incluso para quienes pierden una ventaja?"
      }
    },
    {
      "author": "machiavelli",
      "ref": "9",
      "en": "The people do not wish to be ruled nor oppressed by the nobles, and the nobles wish to rule and oppress the people.",
      "es": "En todas las ciudades hay siempre dos tendencias que tienen su origen, ora en que el pueblo rechaza la opresión de los poderosos, ora en que los poderosos se proponen dominar al pueblo.",
      "related": "M17",
      "practice": {
        "en": "If a decision falls hardest on people without a voice, how will you hear their side?",
        "es": "Si una decisión pesa más sobre quienes no tienen voz, ¿cómo escucharás su versión?"
      }
    },
    {
      "author": "machiavelli",
      "ref": "23",
      "en": "Because there is no other way of guarding oneself from flatterers except letting men understand that to tell you the truth does not offend you.",
      "es": "Cuando comprendas que nadie te ofende diciéndote la verdad huirás de las adulaciones.",
      "related": "S3",
      "practice": {
        "en": "When did a disagreement last improve your plan? What made it safe to speak up?",
        "es": "¿Cuándo mejoró tu plan gracias a un desacuerdo? ¿Qué permitió hablar con confianza?"
      }
    },
    {
      "author": "machiavelli",
      "ref": "25",
      "en": "I compare her to one of those raging rivers, which when in flood overflows the plains, sweeping away trees and buildings, bearing away the soil from place to place.",
      "es": "Comparo a la fortuna con un río de corriente caudalosa que, cuando sale de madre, derriba árboles, derriba casas, arranca terrenos de una parte y los lleva rápidamente a otra.",
      "related": "S18",
      "practice": {
        "en": "Flood defenses are built in dry weather. What can you prepare before the next rush?",
        "es": "Las defensas contra inundaciones se construyen en época seca. ¿Qué puedes preparar antes del próximo pico de trabajo?"
      }
    },
    {
      "author": "machiavelli",
      "ref": "25",
      "en": "The cautious man, when it is time to turn adventurous, does not know how to do it, hence he is ruined.",
      "es": "El calmoso y el reflexivo suele perderse porque no sabe obrar con diligencia y con presteza cuando tiene que obrar así.",
      "related": "P5",
      "practice": {
        "en": "Which habit once protected you but now slows you down? What has changed around it?",
        "es": "¿Qué hábito antes te protegía y ahora te retrasa? ¿Qué cambió a tu alrededor?"
      }
    }
  ]
};
  const readings = {
  "E4": {
    "author": "epictetus",
    "ref": "5",
    "en": "Men are disturbed not by things, but by the views which they take of things.",
    "es": "No son las cosas las que atormentan a los hombres, sino las opiniones que se tienen de ellas."
  },
  "M14": {
    "author": "marcus",
    "ref": "4.43",
    "en": "Time is a river, a violent torrent of things coming into being. Each one, as soon as it has appeared, is swept away: it is succeeded by another which is swept away in its turn.",
    "es": "El tiempo es como un río, y aun como un rápido torrente, que arrastra cuanto hay en el mundo; porque lo mismo es dejarse ver cada una de las cosas, que desaparecer precipitadamente, y sucederla otra, y también ser arrebatada con igual prontitud."
  },
  "E26": {
    "author": "epictetus",
    "ref": "4",
    "en": "I will now go to bathe and keep my own will in harmony with nature.",
    "es": "Quiero ir al baño, pero también quiero observar el modo de vivir que me he propuesto."
  },
  "E17": {
    "author": "epictetus",
    "ref": "10",
    "en": "Upon every accident, remember to turn toward yourself and inquire what faculty you have for its use.",
    "es": "En todo lo que te sucediere, considera en ti mismo el medio que tienes de defenderte."
  },
  "M8": {
    "author": "marcus",
    "ref": "4.49",
    "en": "Be like a promontory against which the waves are always breaking. It stands fast, and stills the waters that rage around it.",
    "es": "Haz por ser semejante a un promontorio contra quien las olas de la mar se estrellan de continuo y él se mantiene inmóvil, mientras que ellas hinchadas caen y se adormecen alrededor."
  },
  "S18": {
    "author": "seneca",
    "ref": "26",
    "en": "No general ever trusts so implicitly is the maintenance of peace as not to make himself ready for a war, which, though it may not actually be waged, has nevertheless been declared.",
    "es": "El capitán general jamás confía tanto de la paz, que no se prevenga para la guerra: que si ésta no se hace, está por lo menos intimada."
  },
  "E12": {
    "author": "epictetus",
    "ref": "20",
    "en": "Remember that it is not he who gives abuse or blows, who affronts, but the view we take of these things as insulting.",
    "es": "Acuérdate que no te ofende el que te injuria, ni el que te golpea, sino la opinión que has concebido."
  },
  "M3": {
    "author": "marcus",
    "ref": "4.1",
    "en": "Even so a fire masters that which is cast upon it, and though a small flame would have been extinguished, your great blaze quickly makes the added fuel its own, consumes it, and grows mightier therefrom.",
    "es": "No de otra manera que cuando un vehemente fuego se apodera de la materia que encuentra o le arrojan, capaz de apagar otra pequeña luz, al instante se la convierte en sí mismo, y resuelve, y con esto mismo se propaga y crece."
  },
  "S14": {
    "author": "seneca",
    "ref": "24",
    "en": "A benefit should be invested in the same manner as a treasure buried deep in the earth, which you would not dig up unless actually obliged.",
    "es": "Colóquese el beneficio como el tesoro escondido en parte secreta, que no le saques sino es cuando la necesidad te obligare."
  },
  "M21": {
    "author": "marcus",
    "ref": "7.22",
    "en": "It is man's special business to love even those who err.",
    "es": "Es propio del hombre el amar aun a los que le ofendan."
  },
  "E20": {
    "author": "epictetus",
    "ref": "17",
    "en": "Remember that you are an actor in a drama of such sort as the Author chooses—if short, then in a short one; if long, then in a long one.",
    "es": "Acuérdate que conviene que representes la parte que te ha querido dar el autor de la comedia. Si es corto tu papel, represéntale corto; y si largo, represéntale largo."
  },
  "E6": {
    "author": "epictetus",
    "ref": "9",
    "en": "Sickness is an impediment to the body, but not to the will unless itself pleases.",
    "es": "La enfermedad es un impedimento del cuerpo, no de la voluntad."
  },
  "S1": {
    "author": "seneca",
    "ref": "1",
    "en": "We must therefore first define clearly what it is at which we aim.",
    "es": "Ante todas cosas, pues, hemos de proponer cuál es la que apetecemos."
  },
  "E18": {
    "author": "epictetus",
    "ref": "11",
    "en": "While he permits you to possess it, hold it as something not your own, as do travelers at an inn.",
    "es": "Por lo cual conviene que mientras la tienes a tu disposición, la tengas por extraña, no haciendo más caso de ella que el caminante hace de las posadas en que aloja."
  },
  "S12": {
    "author": "seneca",
    "ref": "20",
    "en": "I will do nothing because of public opinion, but everything because of conscience.",
    "es": "No haré cosa alguna por la opinión, harélas todas por la conciencia."
  },
  "E24": {
    "author": "epictetus",
    "ref": "46",
    "en": "For sheep do not hastily throw up the grass to show the shepherds how much they have eaten, but, inwardly digesting their food, they produce it outwardly in wool and milk.",
    "es": "Las ovejas no vuelven a dar el heno ni la hierba que han comido, pero en recompensa engordan y dan leche y lana a sus dueños."
  },
  "M24": {
    "author": "marcus",
    "ref": "7.7",
    "en": "Be not ashamed of taking assistance. It is laid upon you to do your part, as on a soldier when the wall is stormed. What, then, if you are lame, and cannot scale the battlements alone, but can with another's help?",
    "es": "No te corras de ser ayudado de otro; te incumbe cumplir con tu deber, del mismo modo que al soldado le toca el dar el asalto a la fortaleza; ¿pues qué importa el que tú, estando cojo, no puedas subir a las almenas por ti solo si te es posible con el amparo de otro?"
  },
  "E13": {
    "author": "epictetus",
    "ref": "34",
    "en": "Let the affair wait your leisure, and procure yourself some delay.",
    "es": "Mira desde luego que no dejes arrebatarte de esta idea y examínala en ti mismo y toma tiempo de hacer reflexión sobre ella."
  },
  "M20": {
    "author": "marcus",
    "ref": "6.54",
    "en": "What profits not the swarm profits not the bee.",
    "es": "Lo que no es bueno para el enjambre, tampoco es conducente para la abeja."
  },
  "M17": {
    "author": "marcus",
    "ref": "2.1",
    "en": "We are made by nature for mutual assistance, like the feet, the hands, the eyelids, the upper and lower rows of teeth.",
    "es": "Porque los hombres hemos nacido para ayudarnos mutuamente como lo hacen los pies, las manos, los párpados, los dos órdenes de dientes, el superior e inferior."
  },
  "S15": {
    "author": "seneca",
    "ref": "24",
    "en": "Wherever there is a human being, there is an opportunity for a benefit.",
    "es": "Dondequiera que hay hombre, hay lugar de hacer beneficio."
  },
  "S5": {
    "author": "seneca",
    "ref": "5",
    "en": "For no one can be styled happy who is beyond the influence of truth.",
    "es": "Y ninguno que estuviere apartado de la verdad se podrá llamar bienaventurado."
  },
  "E19": {
    "author": "epictetus",
    "ref": "15",
    "en": "Remember that you must behave as at a banquet.",
    "es": "Acuérdate que debes comportarte en la vida como en un banquete."
  },
  "M7": {
    "author": "marcus",
    "ref": "4.11",
    "en": "Think not as your insulter judges or wishes you to judge: but see things as they truly are.",
    "es": "No mires las injurias por el lado que las ve quien te injuria, o por el lado que éste pretende que las veas, sino míralas como son realmente en sí mismas."
  },
  "M0": {
    "author": "marcus",
    "ref": "8.47",
    "en": "When you are grieved about anything external it is not the thing itself which afflicts you, but your judgment about it. This judgment it is in your power to efface.",
    "es": "Si te contristas por alguna cosa exterior, no es ella la que te conturba, sino el propio juicio formado acerca de la misma, si bien tienes en tu mano el abolirlo al instante."
  },
  "M16": {
    "author": "marcus",
    "ref": "10.16",
    "en": "Discourse no more of what a good man should be; but be one.",
    "es": "De hoy más, déjate absolutamente de disputar cuál conviene que sea un hombre bueno, sino procura ser tal en realidad."
  },
  "S16": {
    "author": "seneca",
    "ref": "26",
    "en": "Riches are slaves in the house of a wise man, but masters in that of a fool.",
    "es": "Que las riquezas que tuviere el sabio estarán en esclavitud, y las que tuviese el ignorante en imperio."
  },
  "M10": {
    "author": "marcus",
    "ref": "6.6",
    "en": "The best revenge is not to copy him that wronged you.",
    "es": "El mejor modo de vengar la injuria es que no imites al que te la hizo."
  },
  "E10": {
    "author": "epictetus",
    "ref": "38",
    "en": "As in walking you take care not to tread upon a nail, or turn your foot, so likewise take care not to hurt the ruling faculty of your mind.",
    "es": "Cuando te paseas reparas en no caminar sobre los clavos que se encuentran en tu camino. Así en la vida has de tener cuidado que la parte superior de tu alma no sea ofendida por algunas pasiones brutales o por algunas falsas opiniones."
  },
  "E8": {
    "author": "epictetus",
    "ref": "46",
    "en": "Thus, at an entertainment, do not discourse how people ought to eat, but eat as you ought.",
    "es": "Cuando se está en un banquete no es ocasión de hablar de comer con crianza, se debe comer con crianza sin decirlo."
  },
  "M6": {
    "author": "marcus",
    "ref": "7.8",
    "en": "Be not troubled about the future. You will come to it, if need be, with the same power to reason, as you use upon your present business.",
    "es": "No te perturbe lo que vendrá después, porque si fuere necesario, tú le saldrás al encuentro armado de la misma razón de que ahora te vales para las cosas presentes."
  },
  "E9": {
    "author": "epictetus",
    "ref": "11",
    "en": "Never say of anything, “I have lost it,” but, “I have restored it.”",
    "es": "Nunca digas que has perdido alguna cosa, sino siempre di que la has restituido."
  },
  "E11": {
    "author": "epictetus",
    "ref": "39",
    "en": "The body is to everyone the proper measure of its possessions, as the foot is of the shoe.",
    "es": "El cuerpo debe ser la medida de las riquezas como el pie es la medida del zapato."
  },
  "E27": {
    "author": "epictetus",
    "ref": "33",
    "en": "Be mostly silent.",
    "es": "Guarda el silencio cuanto te fuere posible."
  },
  "E25": {
    "author": "epictetus",
    "ref": "25",
    "en": "For how much are lettuces sold? An obulus, for instance. If another, then, paying an obulus, takes the lettuces, and you, not paying it, go without them, do not imagine that he has gained any advantage over you.",
    "es": "Supón, por ejemplo, que se venden lechugas y que valen un dinero: si alguno paga el precio, se las dan, pero si tú no quisieres pagar nada, no las tendrás."
  },
  "S11": {
    "author": "seneca",
    "ref": "20",
    "en": "Whatever I may possess, I will neither hoard it greedily nor squander it recklessly.",
    "es": "Todo lo que yo tuviere, ni lo guardaré con escasez ni lo derramaré con prodigalidad."
  },
  "S2": {
    "author": "seneca",
    "ref": "1",
    "en": "But as long as we wander at random, not following any guide except the shouts and discordant clamours of those who invite us to proceed in different directions, our short life will be wasted in useless roamings, even if we labour both day and night to get a good understanding.",
    "es": "Todo el tiempo que andamos vagando, sin llevar otra guía más que el estruendo y vocería de los distraídos que nos llama a diversas acciones, se consume entre errores nuestra vida, que es breve, cuando de día y de noche se ocupa en buenas obras."
  },
  "S7": {
    "author": "seneca",
    "ref": "9",
    "en": "As in a tilled-field, when ploughed for corn, some flowers are found amongst it, and yet, though these posies may charm the eye, all this labour was not spent in order to produce them.",
    "es": "Los campos, que estando arados para las mieses dan también algunas flores, y aunque éstas deleitan la vista, no se puso para ellas el trabajo."
  },
  "M18": {
    "author": "marcus",
    "ref": "4.3",
    "en": "Nowhere can a man find any retreat more quiet and more full of leisure than in his own soul.",
    "es": "En ninguna parte tiene el hombre un retiro más quieto ni más desocupado que dentro de su mismo espíritu."
  },
  "E14": {
    "author": "epictetus",
    "ref": "50",
    "en": "How long, then, will you delay to demand of yourself the noblest improvements, and in no instance to transgress the judgments of reason?",
    "es": "¿Hasta cuándo dilatas el aplicarte a estas cosas y a poner en práctica estas excelentes instrucciones?"
  },
  "S0": {
    "author": "seneca",
    "ref": "1",
    "en": "All men, brother Gallio, wish to live happily, but are dull at perceiving exactly what it is that makes life happy.",
    "es": "Todos, oh hermano Galión, desean vivir bienaventuradamente; pero andan a ciegas en el conocimiento de aquello que hace bienaventurada la vida."
  },
  "M13": {
    "author": "marcus",
    "ref": "4.24",
    "en": "Most things you say and do are not necessary. Have done with them, and you will be more at leisure and less perturbed. On every occasion, then, ask yourself the question, Is this thing not unnecessary?",
    "es": "Porque si uno supiese cercenar las más de aquellas cosas que los hombres decimos y hacemos no siendo necesarias, se hallaría más desocupado y con menor perturbación; de aquí se colige que es muy del caso reflexionar en cada una de las cosas, si alguna de ellas será o no una de las necesarias."
  },
  "S13": {
    "author": "seneca",
    "ref": "24",
    "en": "He who believes giving to be an easy matter, is mistaken: it offers very great difficulties, if we bestow our bounty rationally, and do not scatter it impulsively and at random.",
    "es": "Yerra el que piensa que el dar es acción fácil: mucho tiene de dificultad el dar con juicio, y no derramar acaso y con ímpetu."
  },
  "S17": {
    "author": "seneca",
    "ref": "26",
    "en": "A wise man never thinks so much about poverty as when he is surrounded by riches.",
    "es": "El sabio, cuando se halla en medio de las riquezas, medita más en la pobreza."
  },
  "E0": {
    "author": "epictetus",
    "ref": "1",
    "en": "There are things which are within our power, and there are things which are beyond our power. Within our power are opinion, aim, desire, aversion, and, in one word, whatever affairs are our own. Beyond our power are body, property, reputation, office, and, in one word, whatever are not properly our own affairs.",
    "es": "Hay ciertas cosas que dependen de nosotros mismos, como la opinión, la inclinación, los deseos, la aversión, y en una palabra, todas nuestras operaciones. Otras hay también que no dependen, como el cuerpo, las riquezas, la reputación, los imperios, y finalmente, todo aquello que no es de nuestra operación."
  },
  "P3": {
    "author": "machiavelli",
    "ref": "18",
    "en": "Every one sees what you appear to be, few really know what you are.",
    "es": "Cada uno verá lo que pareces, pero pocos sabrán quién eres."
  },
  "P9": {
    "author": "machiavelli",
    "ref": "23",
    "en": "Because there is no other way of guarding oneself from flatterers except letting men understand that to tell you the truth does not offend you.",
    "es": "Cuando comprendas que nadie te ofende diciéndote la verdad huirás de las adulaciones."
  },
  "M23": {
    "author": "marcus",
    "ref": "12.17",
    "en": "If a thing be not becoming, do it not; if not true, say it not.",
    "es": "En realidad todo tu deseo debería encaminarse a que no hicieses cosa a no ser que fuese decorosa, ni dijeses palabra a no ser que fuese verdadera."
  },
  "P7": {
    "author": "machiavelli",
    "ref": "6",
    "en": "The innovator has for enemies all those who have done well under the old conditions, and lukewarm defenders in those who may do well under the new.",
    "es": "El legislador tiene por enemigos a cuantos vivían como el pez en el agua con el régimen anterior, y sólo encuentra timidos defensores entre los favorecidos con el nuevo régimen."
  },
  "S3": {
    "author": "seneca",
    "ref": "2",
    "en": "Let us therefore inquire, not what is most commonly done, but what is best for us to do.",
    "es": "Busquemos lo que se hizo bien, y no lo que está más usado."
  },
  "P5": {
    "author": "machiavelli",
    "ref": "25",
    "en": "I hold it to be true that Fortune is the arbiter of one-half of our actions, but that she still leaves us to direct the other half, or perhaps a little less.",
    "es": "Me atrevo a aventurar el juicio de que si de la fortuna depende la mitad de nuestros actos, los hombres dirigimos cuando menos la otra mitad."
  }
};
  const authors = {
    marcus: 'Marco Aurelio', epictetus: 'Epicteto', seneca: 'Séneca',
    caesar: 'Julio César', machiavelli: 'Nicolás Maquiavelo'
  };
  const modules = {
    english: { author:'marcus', portrait:'marcus-aurelius.webp', start:0 },
    c1: { author:'epictetus', portrait:'epictetus.webp', start:29 },
    peak: {author:'caesar', portrait:'julius-caesar.webp'}, 
    amazon: { author:'seneca', portrait:'seneca.webp', start:58 }
  };
  const stoics = ['marcus', 'epictetus', 'seneca'];
  const asEntry = (author,entry) => ({author,...entry});

  // Interleave one entry from each Stoic before inserting selected classical readings.
  const classical = [];
  bank.machiavelli.forEach((entry,index)=>{
    if (index < bank.caesar.length) classical.push(asEntry('caesar', bank.caesar[index]));
    classical.push(asEntry('machiavelli',entry));
  });
  const queue = [];
  for (let index=0; index<bank.marcus.length; index++) {
    for (const author of stoics) queue.push(asEntry(author,bank[author][index]));
    const next = Math.floor((index+1)*classical.length/bank.marcus.length);
    const previous = Math.floor(index*classical.length/bank.marcus.length);
    if (next>previous) queue.push(classical[previous]);
  }

  const portraits={marcus:'marcus-aurelius.webp',seneca:'seneca.webp',epictetus:'epictetus.webp',caesar:'julius-caesar.webp',machiavelli:'machiavelli.webp'};
  const names={
    en:{marcus:'Marcus Aurelius',epictetus:'Epictetus',seneca:'Seneca',caesar:'Julius Caesar',machiavelli:'Niccolò Machiavelli'},
    es:authors
  };
  const works={
    en:{marcus:['Meditations','G. W. Chrystal'],epictetus:['The Enchiridion','T. W. Higginson'],seneca:['Of a Happy Life','A. Stewart'],machiavelli:['The Prince','W. K. Marriott'],caesar:['The Gallic War','W. A. McDevitte']},
    es:{marcus:['Soliloquios','J. Díaz de Miranda'],epictetus:['Máximas','A. Brun'],seneca:['De la vida bienaventurada','Wikisource'],machiavelli:['El príncipe','J. Sánchez Rojas'],caesar:['La guerra de las Galias','J. Goya y Muniain']}
  };
  function source(item,language){
    const en=language==='en';
    let [name,edition]=works[language][item.author];
    if(item.adapt){
      if(item.author==='caesar')name=item.ref.startsWith('IX.')?(en?'Letters to Atticus':'Cartas a Ático'):(en?'The Civil War':'La guerra civil');
      if(item.author==='seneca'&&item.ref)name=item.ref==='I.3'?(en?'On the Shortness of Life':'Sobre la brevedad de la vida'):(en?'Letters to Lucilius':'Cartas a Lucilio');
      return (en?'Adaptation':'Adaptación')+(item.ref?' · '+name+' '+item.ref:'');
    }
    return name+' '+item.ref+' · '+edition;
  }
  function QuoteListen({text,en,reflected}) {
    const {createElement:h,useState,useRef,useEffect}=w.React;
    const [state,setState]=useState('idle'), live=useRef(null);
    const active=state==='playing';
    function cancel() {
      if(!live.current)return;
      live.current=null;
      w.StoicAudio?.stop?.();
    }
    useEffect(()=>{
      function hide(){if(document.hidden&&live.current){cancel();setState('idle')}}
      document.addEventListener('visibilitychange',hide);
      return ()=>{document.removeEventListener('visibilitychange',hide);cancel()};
    },[text]);
    function toggle() {
      if(live.current){cancel();setState('idle');return}
      if(!w.StoicAudio?.speak){setState('failed');return}
      const request={};live.current=request;setState('playing');
      function finish(next){
        if(live.current!==request)return;
        live.current=null;setState(next);
      }
      let rate=1;
      try{rate=Number(w.localStorage?.getItem('stayStoicSpeechRate'))||1}catch{}
      w.StoicAudio.speak(text,Math.min(1.4,Math.max(0.6,rate)),message=>{
        if(message==='Playback complete.')finish('idle');
        else if(/failed|unavailable|unable to play/i.test(message))finish('failed');
      },undefined,()=>finish('idle'));
    }
    const object=en?(reflected?'companion passage':'quotation'):(reflected?'pasaje relacionado':'cita');
    const action=active?(en?'Stop':'Detener'):(en?'Listen':'Oír en inglés');
    const label=en?(active?'Stop ':'Listen to ')+object+' in English':(active?'Detener audio de ':'Oír ')+object+' en inglés';
    return h('div',{className:'quote-player'},
      h('button',{type:'button',className:'stoic-flip-button quote-audio','aria-label':label,onClick:toggle},
        h('span',{'aria-hidden':true},active?'■':'▶'),action),
      state==='failed'&&h('span',{role:'status',className:'stoic-moment-reference'},en?'Audio unavailable. Try again.':'Audio no disponible. Inténtalo de nuevo.'));
  }
  w.QuotePlayer=QuoteListen;
  w.QuoteOnly=Passage;
  function QuoteFace({item,moduleId,day}){
    const {createElement:h,useState}=w.React;
    const [language,setLanguage]=useState('en'),[expanded,expand]=useState(false),[turned,turn]=useState(false);
    const en=language==='en',related=readings[item.related];
    const title=stoics.includes(item.author)?(en?'Stoic moment':'Momento estoico'):(en?'Classical reading':'Lectura clásica');
    function content(body,companion){
      return h(w.React.Fragment,null,
        h('div',{className:companion?'reading-label quote-line':'quote-line'},
          h('div',{className:'stoic-moment-heading'},companion?(en?'Companion passage':'Lectura relacionada'):title),
          !companion&&w.StudyNav&&h(w.StudyNav.Star,{id:moduleId,day,quote:item.en,es:!en}),
          h(QuoteListen,{text:body.en,en,reflected:companion,key:language+':'+companion})),
        h(body.adapt?'p':'blockquote',{className:'reading-text',lang:language},body.adapt?body[language]:'“'+body[language]+'”'),
        h('div',{className:'stoic-moment-author'},names[language][body.author]),
        h('div',{className:'stoic-moment-reference'},source(body,language)));
    }
    const portrait=expanded?related:item;
    return h('article',{className:'stoic-moment',lang:language,'data-quote-author':item.author,'data-portrait-author':portrait.author},
      h('div',{className:'stoic-moment-copy'},
       h('div',{'aria-live':'polite','aria-atomic':true},
        h('div',{key:language,className:turned?'stoic-flip-face':undefined},
           content(item,false),
           expanded&&h('div',{className:'ss-passage'},h('div',{className:'reading-exercise'},item.practice[language]),content(related,true)))),
       h('div',{className:'reading-actions'},
         h('button',{type:'button',className:'stoic-flip-button','aria-expanded':expanded,onClick:()=>expand(v=>!v)},
           expanded?(en?'↻ Passage':'↻ Cita'):(en?'↻ Reflection':'↻ Reflexión')),
         h('button',{type:'button',className:'stoic-flip-button',lang:en?'es':'en',onClick:()=>{turn(true);setLanguage(en?'es':'en')}},en?'Español':'English'))),
      h('img',{src:portraits[portrait.author],alt:(en?'Bust of ':'Busto de ')+names[language][portrait.author],className:'stoic-moment-bust'}));
  }

  w.PathReading = key => {
    const person = {E:'epictetus',M:'marcus',S:'seneca'}[key[0]];
    const item = readings[key] || bank[person]?.[Number(key.slice(1))];
    if (!item || item.adapt) throw Error('Missing book passage '+key);
    const x={...item,author:person};
    return {en:item.en,es:item.es,author:person,portrait:portraits[person],names:{en:names.en[person],es:names.es[person]},refs:{en:source(x,'en'),es:source(x,'es')}};
  };
  w.StayStoicMoment = function StayStoicMoment(props) {
    const face=Passage(props);
    if(!w.StoicPrinciple)return face;
    const h=w.React.createElement;
    return h(w.React.Fragment,null,face,h(w.StoicPrinciple,{...props,key:props.moduleId+':'+props.day}));
  };
  function Passage({day,moduleId}) {
    const defaultPortrait = modules[moduleId];
    if(moduleId==='peak'){
      const peakIndex=(Math.max(1,Number(day)||1)-1)%bank.caesar.length;
      return w.React.createElement(QuoteFace,{day,moduleId,key:'peak:'+day,item:asEntry('caesar',bank.caesar[peakIndex]),defaultPortrait,peakIndex});
    }
    const index = ((Math.max(1,Number(day)||1)-1)+defaultPortrait.start)%queue.length;
    return w.React.createElement(QuoteFace,{day,moduleId,key:moduleId+':'+day,item:queue[index],defaultPortrait});
  };
})(window);
