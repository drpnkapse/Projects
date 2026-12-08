import { Origami } from "lucide-react";

export const characters = [

  // HEROES


   // =========================
  // ORIGINAL AVENGERS
  // =========================

  {
    id: 1,
    slug: "iron-man",
    name: "IRON MAN",
    realName: "Tony Stark",
    category: "hero",
    role: "GENIUS · BILLIONAIRE · AVENGER",
    universe: "EARTH-616",
    image: "/images/characters/iron-man.jpg",
    firstAppearance: "Iron Man (2008)",
    actor: "Robert Downey Jr.",
    team: "Avengers",
    origin:"Tony Stark transformed from a wealthy weapons manufacturer into one of the world's greatest heroes after being captured and forced to build a weapon. Using his intelligence and engineering skills, he created the Iron Man armor and dedicated his life to protecting humanity as a founding member of the Avengers.",
    description:
      "A brilliant inventor who transforms himself into one of Earth's greatest protectors.",
    powers: [
      "Genius-level intelligence",
      "Advanced technology",
      "Powered armor",
      "Flight"
    ],
    movies: [
      "Iron Man",
      "The Avengers",
      "Avengers: Age of Ultron",
      "Avengers: Infinity War",
      "Avengers: Endgame"
    ]
  },

  {
    id: 2,
    slug: "captain-america",
    name: "CAPTAIN AMERICA",
    realName: "Steve Rogers",
    category: "hero",
    role: "THE FIRST AVENGER",
    universe: "EARTH-616",
    image: "/images/characters/captain-america.jpg",
    firstAppearance: "Captain America: The First Avenger (2011)",
    actor: "Chris Evans",
    team: "Avengers",
    origin:"Steve Rogers began as a physically weak but determined young man who dreamed of serving his country during World War II. After receiving the Super Soldier Serum, he became Captain America and led the fight against Hydra, eventually awakening decades later to defend a world he barely recognized.",
    description:
      "A courageous soldier whose determination and leadership inspire an entire generation.",
    powers: [
      "Enhanced strength",
      "Enhanced agility",
      "Combat mastery",
      "Leadership"
    ],
    movies: [
      "Captain America: The First Avenger",
      "The Avengers",
      "Captain America: Civil War",
      "Avengers: Endgame"
    ]
  },

  {
    id: 3,
    slug: "thor",
    name: "THOR",
    realName: "Thor Odinson",
    category: "hero",
    role: "GOD OF THUNDER",
    universe: "EARTH-616",
    image: "/images/characters/thor.jpg",
    firstAppearance: "Thor (2011)",
    actor: "Chris Hemsworth",
    team: "Avengers",
    origin:"Thor, the Asgardian God of Thunder, was once an arrogant prince who believed strength alone made him worthy of the throne. After being banished to Earth, he learned humility and sacrifice, eventually becoming a powerful Avenger and one of the universe's greatest protectors.",
    description:
      "The Asgardian God of Thunder, wielding incredible power and legendary weapons.",
    powers: [
      "Thunder manipulation",
      "Superhuman strength",
      "Lightning",
      "Immortality"
    ],
    movies: [
      "Thor",
      "The Avengers",
      "Thor: Ragnarok",
      "Avengers: Infinity War",
      "Avengers: Endgame"
    ]
  },

  {
    id: 4,
    slug: "hulk",
    name: "HULK",
    realName: "Bruce Banner",
    category: "hero",
    role: "THE STRONGEST AVENGER",
    universe: "EARTH-616",
    image: "/images/characters/hulk.jpg",
    firstAppearance: "The Incredible Hulk (2008)",
    actor: "Mark Ruffalo",
    team: "Avengers",
    origin:"Bruce Banner was a brilliant scientist whose life changed after exposure to gamma radiation during an experiment. The accident transformed him into the powerful Hulk whenever his emotions overwhelmed him, forcing him to struggle between his human intelligence and the destructive strength hidden within him.",
    description: "A brilliant scientist who transforms into an incredibly powerful green giant.",
    powers: ["Superhuman strength", "Regeneration", "Durability", "Gamma radiation"],
    movies: ["The Incredible Hulk", "The Avengers", "Avengers: Age of Ultron", "Thor: Ragnarok", "Avengers: Infinity War", "Avengers: Endgame", "Shang-Chi and the Legend of the Ten Rings"]
  },

    {
    id: 5,
    slug: "black-widow",
    name: "BLACK WIDOW",
    realName: "Natasha Romanoff",
    category: "hero",
    role: "MASTER SPY · AVENGER",
    universe: "EARTH-616",
    image: "/images/characters/black-widow.jpg",
    firstAppearance: "Iron Man 2 (2010)",
    actor: "Scarlett Johansson",
    team: "Avengers",
    origin:"Natasha Romanoff was trained from childhood in the Red Room, where she became one of the world's deadliest assassins. After escaping her past and joining S.H.I.E.L.D., she dedicated her skills to protecting others and became a trusted member of the Avengers.",
    description: "A highly trained former assassin who becomes one of the Avengers' most trusted members.",
    powers: ["Expert martial arts", "Espionage", "Weapons mastery", "Tactical intelligence"],
    movies: ["Iron Man 2", "The Avengers", "Captain America: The Winter Soldier", "Avengers: Age of Ultron", "Captain America: Civil War", "Avengers: Infinity War", "Avengers: Endgame", "Black Widow"]
  },

    {
    id: 6,
    slug: "hawkeye",
    name: "HAWKEYE",
    realName: "Clint Barton",
    category: "hero",
    role: "MASTER ARCHER",
    universe: "EARTH-616",
    image: "/images/characters/hawkeye.png",
    firstAppearance: "Thor (2011)",
    actor: "Jeremy Renner",
    team: "Avengers",
    origin:"Clint Barton is a highly skilled marksman whose exceptional archery abilities made him one of S.H.I.E.L.D.'s most valuable agents. Despite having no superhuman powers, he fought alongside the Avengers and remained devoted to protecting his family and the people he cared about.",
    description: "A highly skilled marksman whose incredible accuracy makes him a valuable Avenger.",
    powers: ["Expert archery", "Precision aiming", "Combat skills", "Tactical expertise"],
    movies: ["Thor", "The Avengers", "Avengers: Age of Ultron", "Captain America: Civil War", "Avengers: Endgame"]
  },

    // =========================
    // AVENGERS & ALLIES
    // =========================


   {
    id: 7,
    slug: "spider-man",
    name: "SPIDER-MAN",
    realName: "Peter Parker",
    category: "hero",
    role: "YOUR FRIENDLY NEIGHBORHOOD HERO",
    universe: "EARTH-616",
    image: "/images/characters/spider-man.jpg",
    firstAppearance: "Captain America: Civil War (2016)",
    actor: "Tom Holland",
    team: "Avengers",
    origin:"Peter Parker was an ordinary teenager whose life changed after being bitten by a radioactive spider. Gifted with extraordinary abilities, he embraced the responsibility of becoming Spider-Man and learned that being a hero meant making difficult sacrifices to protect the people he loved.",
    description:
      "A young hero balancing everyday life with extraordinary responsibility.",
    powers: [
      "Spider-sense",
      "Wall crawling",
      "Superhuman agility",
      "Web technology"
    ],
    movies: [
      "Captain America: Civil War",
      "Spider-Man: Homecoming",
      "Spider-Man: Far From Home",
      "Spider-Man: No Way Home"
    ]
  },

  {
    id: 8,
    slug: "doctor-strange",
    name: "DOCTOR STRANGE",
    realName: "Stephen Strange",
    category: "hero",
    role: "MASTER OF THE MYSTIC ARTS",
    universe: "EARTH-616",
    image: "/images/characters/doctor-strange.jpg",
    firstAppearance: "Doctor Strange (2016)",
    actor: "Benedict Cumberbatch",
    team: "Masters of the Mystic Arts",
    origin:"Stephen Strange was a highly successful neurosurgeon whose career ended after a devastating car accident damaged his hands. Searching for a cure, he discovered the mystic arts and eventually became the Sorcerer Supreme, defending reality against supernatural threats and dangerous forces.",
    description:
      "A former surgeon who becomes a powerful sorcerer and protector of reality.",
    powers: [
      "Magic",
      "Mystic portals",
      "Astral projection",
      "Reality manipulation"
    ],
    movies: [
      "Doctor Strange",
      "Avengers: Infinity War",
      "Avengers: Endgame",
      "Doctor Strange in the Multiverse of Madness"
    ]
  },

   {
    id: 9,
    slug: "scarlet-witch",
    name: "SCARLET WITCH",
    realName: "Wanda Maximoff",
    category: "hero",
    role: "THE SCARLET WITCH",
    universe: "EARTH-616",
    image: "/images/characters/scarlet-witch.jpg",
    firstAppearance: "Captain America: The Winter Soldier (2014)",
    actor: "Elizabeth Olsen",
    team: "Avengers",
    origin:"Wanda Maximoff developed extraordinary magical abilities after being exposed to the Mind Stone. Initially driven by revenge and loss, she eventually became one of Earth's most powerful heroes, discovering the true extent of her chaos magic while struggling with grief and the consequences of her powers.",
    description: "A powerful magic wielder whose abilities can alter reality itself.",
    powers: ["Chaos magic", "Telekinesis", "Telepathy", "Reality manipulation"],
    movies: ["Avengers: Age of Ultron", "Captain America: Civil War", "Avengers: Infinity War", "Avengers: Endgame", "Doctor Strange in the Multiverse of Madness"]
  },

    {
    id: 10,
    slug: "captain-marvel",
    name: "CAPTAIN MARVEL",
    realName: "Carol Danvers",
    category: "hero",
    role: "COSMIC AVENGER",
    universe: "EARTH-616",
    image: "/images/characters/captain-marvel.jpg",
    firstAppearance: "Captain Marvel (2019)",
    actor: "Brie Larson",
    team: "Avengers",
    origin:"Carol Danvers was a former United States Air Force pilot whose life changed after an explosion involving the Tesseract gave her extraordinary cosmic powers. Initially known as Vers, she eventually discovered her true identity and became Captain Marvel, one of the universe's most powerful heroes and a defender of countless worlds.",
    description: "A former Air Force pilot empowered by cosmic energy with extraordinary abilities.",
    powers: ["Energy projection", "Flight", "Superhuman strength", "Energy absorption"],
    movies: ["Captain Marvel", "Avengers: Endgame", "Shang-Chi and the Legend of the Ten Rings", "The Marvels"]
  },

    {
    id: 11,
    slug: "vision",
    name: "VISION",
    realName: "Vision",
    category: "hero",
    role: "SYNTHETIC AVENGER",
    universe: "EARTH-616",
    image: "/images/characters/vision.jpg",
    firstAppearance: "Avengers: Age of Ultron (2015)",
    actor: "Paul Bettany",
    team: "Avengers",
    origin:"Vision was an artificial being created using advanced technology, vibranium and the Mind Stone. Designed to protect humanity, he developed his own understanding of emotions, morality and love, eventually becoming a trusted member of the Avengers and forming a deep connection with Wanda Maximoff.",
    description: "An advanced synthetic being created with the Mind Stone who fights to protect humanity.",
    powers: ["Density manipulation", "Flight", "Superhuman strength", "Energy projection"],
    movies: ["Avengers: Age of Ultron", "Captain America: Civil War", "Avengers: Infinity War"]
  },

   {
    id: 12,
    slug: "falcon",
    name: "FALCON",
    realName: "Sam Wilson",
    category: "hero",
    role: "WINGED AVENGER",
    universe: "EARTH-616",
    image: "/images/characters/falcon.jpg",
    firstAppearance: "Captain America: The Winter Soldier (2014)",
    actor: "Anthony Mackie",
    team: "Avengers",
    origin:"Sam Wilson was a former United States Air Force pararescueman who dedicated his life to helping veterans after leaving military service. Equipped with advanced mechanical wings, he became Falcon and joined the Avengers, eventually taking on the responsibility of carrying forward Captain America's legacy.",
    description: "A former Air Force pararescue soldier who uses advanced flight technology to fight alongside the Avengers.",
    powers: ["Aerial combat", "Flight", "Tactical skills", "Advanced technology"],
    movies: ["Captain America: The Winter Soldier", "Avengers: Age of Ultron", "Ant-Man", "Captain America: Civil War", "Avengers: Infinity War", "Avengers: Endgame", "Captain America: Brave New World"]
  },

   {
    id: 13,
    slug: "black-panther",
    name: "BLACK PANTHER",
    realName: "T'Challa",
    category: "hero",
    role: "KING OF WAKANDA",
    universe: "EARTH-616",
    image: "/images/characters/black-panther.jpg",
firstAppearance: "Captain America: Civil War (2016)",
    actor: "Chadwick Boseman",
    team: "Avengers",
    origin:"T'Challa inherited the throne of Wakanda following the death of his father, King T'Chaka. After embracing his responsibilities as the Black Panther, he became a courageous leader who worked to protect his nation while opening Wakanda to the rest of the world.",
    description:
      "The protector of Wakanda, combining royal leadership with advanced technology.",
    powers: [
      "Enhanced strength",
      "Combat mastery",
      "Vibranium suit",
      "Enhanced senses"
    ],
    movies: [
      "Captain America: Civil War",
      "Black Panther",
      "Avengers: Infinity War",
      "Avengers: Endgame"
    ]
  },

  {
    id: 14,
    slug: "war-machine",
    name: "WAR MACHINE",
    realName: "James Rhodes",
    category: "hero",
    role: "ARMORED AVENGER",
    universe: "EARTH-616",
    image: "/images/characters/war-machine.jpg",
    firstAppearance: "Iron Man (2008)",
    actor: "Don Cheadle",
    team: "Avengers",
    origin:"James Rhodes was a loyal military officer and one of Tony Stark's closest friends. After receiving a heavily armored suit of advanced technology, he became War Machine and fought alongside the Avengers, using his military experience and combat skills to defend the world.",
    description: "A military officer and trusted ally of Tony Stark who operates advanced armored technology.",
    powers: ["Powered armor", "Heavy weapons", "Flight", "Military expertise"],
    movies: ["Iron Man", "Iron Man 2", "Iron Man 3", "Avengers: Age of Ultron", "Captain America: Civil War", "Avengers: Infinity War", "Avengers: Endgame"]
  },



  {
    id: 15,
    slug: "ant-man",
    name: "ANT-MAN",
    realName: "Scott Lang",
    category: "hero",
    role: "SIZE-SHIFTING AVENGER",
    universe: "EARTH-616",
    image: "/images/characters/ant-man.jpg",
    firstAppearance: "Ant-Man (2015)",
    actor: "Paul Rudd",
    team: "Avengers",
    origin:"Scott Lang was a former engineer and convicted thief who struggled to rebuild his life and become a better father to his daughter. After receiving Hank Pym's shrinking technology, he became Ant-Man and used his unusual abilities to protect the world while proving that even an ordinary person could become a hero.",
    description: "A former thief who becomes a hero using advanced technology that allows him to change size.",
    powers: ["Size manipulation", "Superhuman strength", "Ant communication", "Quantum travel"],
    movies: ["Ant-Man", "Captain America: Civil War", "Ant-Man and the Wasp", "Avengers: Endgame", "Ant-Man and the Wasp: Quantumania"]
  },


    {
    id: 16,
    slug: "winter-soldier",
    name: "WINTER SOLDIER",
    realName: "Bucky Barnes",
    category: "hero",
    role: "THE WHITE WOLF",
    universe: "EARTH-616",
    image: "/images/characters/winter-soldier.jpg",
    firstAppearance: "Captain America: The First Avenger (2011)",
    actor: "Sebastian Stan",
    team: "Avengers",
    origin:"Bucky Barnes was Steve Rogers' closest friend who served alongside him during World War II. After being captured and brainwashed by Hydra, he became the Winter Soldier, a feared assassin. Eventually breaking free from his programming, he struggled to overcome his past and reclaim his identity.",
    description: "A former soldier brainwashed into becoming a deadly assassin who later fights for redemption.",
    powers: ["Enhanced strength", "Cybernetic arm", "Combat mastery", "Enhanced reflexes"],
    movies: ["Captain America: The First Avenger", "Captain America: The Winter Soldier", "Captain America: Civil War", "Avengers: Infinity War", "Avengers: Endgame", "Thunderbolts*"]
  },

  {
    id: 17,
    slug: "shuri",
    name: "SHURI",
    realName: "Shuri",
    category: "hero",
    role: "THE NEW BLACK PANTHER",
    universe: "EARTH-616",
    image: "/images/characters/shuri.jpg",
    firstAppearance: "Black Panther (2018)",
    actor: "Letitia Wright",
    team: "Wakanda",
    origin:"Shuri is the brilliant younger sister of T'Challa and the chief technological mind of Wakanda. Her extraordinary intelligence helped advance Wakandan technology and improve the Black Panther suit, while the loss of her brother forced her to confront grief and eventually accept the responsibility of protecting her nation.",
    description: "A brilliant Wakandan inventor who takes on the mantle of Black Panther.",
    powers: ["Advanced technology", "Combat skills", "Vibranium suit", "Scientific genius"],
    movies: ["Black Panther", "Avengers: Infinity War", "Avengers: Endgame", "Black Panther: Wakanda Forever"]
  },

   {
    id: 18,
    slug: "wasp",
    name: "THE WASP",
    realName: "Hope van Dyne",
    category: "hero",
    role: "SIZE-SHIFTING HERO",
    universe: "EARTH-616",
    image: "/images/characters/wasp.png",
    firstAppearance: "Ant-Man (2015)",
    actor: "Evangeline Lilly",
    team: "Ant-Man Family",
    origin:"Hope van Dyne grew up separated from her mother and developed into a highly skilled fighter and scientist. After inheriting the Wasp suit from her father, Hank Pym, she became a powerful superhero with the ability to shrink, fly and fight alongside Ant-Man.",
    description: "A skilled fighter who uses advanced technology to shrink, fly and defend the world.",
    powers: ["Size manipulation", "Flight", "Energy blasts", "Combat mastery"],
    movies: ["Ant-Man", "Ant-Man and the Wasp", "Avengers: Endgame", "Ant-Man and the Wasp: Quantumania"]
  },

    // =========================
    // GUARDIANS OF THE GALAXY
    // =========================


   {
    id: 19,
    slug: "star-lord",
    name: "STAR-LORD",
    realName: "Peter Quill",
    category: "hero",
    role: "LEADER OF THE GUARDIANS",
    universe: "EARTH-616",
    image: "/images/characters/star-lord.jpg",
    firstAppearance: "Guardians of the Galaxy (2014)",
    actor: "Chris Pratt",
    team: "Guardians of the Galaxy",
    origin:"Peter Quill was abducted from Earth as a child and raised among a group of space criminals known as the Ravagers. Calling himself Star-Lord, he became the leader of the Guardians of the Galaxy and discovered a new family among unlikely companions while protecting the universe from powerful threats.",
    description: "A half-human, half-Celestial adventurer who leads a team of unlikely cosmic heroes.",
    powers: ["Combat skills", "Advanced technology", "Weapon mastery", "Celestial heritage"],
    movies: ["Guardians of the Galaxy", "Guardians of the Galaxy Vol. 2", "Avengers: Infinity War", "Avengers: Endgame", "Thor: Love and Thunder", "Guardians of the Galaxy Vol. 3"]
  },

  {
    id: 20,
    slug: "gamora",
    name: "GAMORA",
    realName: "Gamora",
    category: "hero",
    role: "THE DEADLIEST WOMAN IN THE GALAXY",
    universe: "EARTH-616",
    image: "/images/characters/gamora.jpg",
    firstAppearance: "Guardians of the Galaxy (2014)",
    actor: "Zoe Saldaña",
    team: "Guardians of the Galaxy",
    origin:"Gamora was taken from her homeworld by Thanos and raised as his adopted daughter, where she was trained to become a deadly assassin. After turning against him, she joined the Guardians of the Galaxy and fought to stop the destruction caused by the man who had destroyed her childhood.",
    description: "A highly skilled warrior who escapes Thanos and joins the Guardians.",
    powers: ["Superhuman strength", "Combat mastery", "Agility", "Weapon expertise"],
    movies: ["Guardians of the Galaxy", "Guardians of the Galaxy Vol. 2", "Avengers: Infinity War", "Avengers: Endgame", "Guardians of the Galaxy Vol. 3"]
  },

  {
    id: 21,
    slug: "rocket",
    name: "ROCKET",
    realName: "Rocket",
    category: "hero",
    role: "GENIUS ENGINEER",
    universe: "EARTH-616",
    image: "/images/characters/rocket.jpg",
    firstAppearance: "Guardians of the Galaxy (2014)",
    actor: "Bradley Cooper",
    team: "Guardians of the Galaxy",
    origin:"Rocket was once an ordinary animal who was subjected to painful genetic experiments that transformed him into a highly intelligent and technologically gifted creature. Despite his sarcastic personality and difficult past, he found a family among the Guardians of the Galaxy and became one of their most resourceful members.",
    description: "A genetically enhanced raccoon with exceptional engineering and combat abilities.",
    powers: ["Engineering genius", "Weapon mastery", "Tactical intelligence", "Enhanced senses"],
    movies: ["Guardians of the Galaxy", "Guardians of the Galaxy Vol. 2", "Avengers: Infinity War", "Avengers: Endgame", "Thor: Love and Thunder", "Guardians of the Galaxy Vol. 3"]
  },

  {
    id: 22,
    slug: "groot",
    name: "GROOT",
    realName: "Groot",
    category: "hero",
    role: "FLORA COLOSSUS",
    universe: "EARTH-616",
    image: "/images/characters/groot.jpg",
    firstAppearance: "Guardians of the Galaxy (2014)",
    actor: "Vin Diesel",
    team: "Guardians of the Galaxy",
    origin:"Groot is a tree-like alien from Planet X who possesses extraordinary strength and the ability to regenerate his body. After sacrificing himself to save the Guardians of the Galaxy, he grew again from a small branch and became a loyal member of the team, forming a special bond with Rocket.",
    description: "A tree-like alien capable of regenerating and manipulating his wooden body.",
    powers: ["Regeneration", "Plant manipulation", "Superhuman strength", "Body transformation"],
    movies: ["Guardians of the Galaxy", "Guardians of the Galaxy Vol. 2", "Avengers: Infinity War", "Avengers: Endgame", "Thor: Love and Thunder", "Guardians of the Galaxy Vol. 3"]
  },

  {
    id: 23,
    slug: "drax",
    name: "DRAX THE DISTROYER",
    realName: "Drax",
    category: "hero",
    role: "THE DESTROYER",
    universe: "EARTH-616",
    image: "/images/characters/drax.jpg",
    firstAppearance: "Guardians of the Galaxy (2014)",
    actor: "Dave Bautista",
    team: "Guardians of the Galaxy",
    origin:"Drax lost his family when Ronan and Thanos brought destruction to his homeworld. Driven by revenge, he joined the Guardians of the Galaxy and became a powerful warrior whose strength and loyalty made him an important member of the team.",
    description: "A powerful warrior driven by revenge who eventually finds a family among the Guardians.",
    powers: ["Superhuman strength", "Durability", "Combat mastery", "Enhanced endurance"],
    movies: ["Guardians of the Galaxy", "Guardians of the Galaxy Vol. 2", "Avengers: Infinity War", "Avengers: Endgame", "Thor: Love and Thunder", "Guardians of the Galaxy Vol. 3"]
  },

  {
    id: 24,
    slug: "mantis",
    name: "MANTIS",
    realName: "Mantis",
    category: "hero",
    role: "EMPATHIC GUARDIAN",
    universe: "EARTH-616",
    image: "/images/characters/mantis.jpg",
    firstAppearance: "Guardians of the Galaxy Vol. 2 (2017)",
    actor: "Pom Klementieff",
    team: "Guardians of the Galaxy",
    origin:"Mantis was raised by Ego and possesses the unique ability to sense and influence the emotions of others through physical contact. After discovering the truth about her adoptive father, she joined the Guardians of the Galaxy and found friendship, belonging and a family among them.",
    description: "An empathic alien who can sense and influence the emotions of others.",
    powers: ["Empathy", "Emotion manipulation", "Sleep induction", "Enhanced durability"],
    movies: ["Guardians of the Galaxy Vol. 2", "Avengers: Infinity War", "Avengers: Endgame", "Thor: Love and Thunder", "Guardians of the Galaxy Vol. 3"]
  },

  {
    id: 25,
    slug: "nebula",
    name: "NEBULA",
    realName: "Nebula",
    category: "hero",
    role: "CYBERNETIC WARRIOR",
    universe: "EARTH-616",
    image: "/images/characters/nebula.jpg",
    firstAppearance: "Guardians of the Galaxy (2014)",
    actor: "Karen Gillan",
    team: "Guardians of the Galaxy",
    origin:"Nebula was taken by Thanos as a child and forced to compete against her adopted sister Gamora. After years of suffering and painful cybernetic modifications, she eventually turned against Thanos and found acceptance among the Guardians of the Galaxy, transforming from a bitter warrior into a loyal protector.",
    description: "A cybernetically enhanced warrior who overcomes her past and becomes a Guardian.",
    powers: ["Cybernetic enhancements", "Combat mastery", "Enhanced strength", "Regeneration"],
    movies: ["Guardians of the Galaxy", "Guardians of the Galaxy Vol. 2", "Avengers: Infinity War", "Avengers: Endgame", "Thor: Love and Thunder", "Guardians of the Galaxy Vol. 3"]
  },

   // =========================
  // NEW GENERATION HEROES
  // =========================

   {
    id: 26,
    slug: "valkyrie",
    name: "VALKYRIE",
    realName: "Brunnhilde",
    category: "hero",
    role: "KING OF NEW ASGARD",
    universe: "EARTH-616",
    image: "/images/characters/valkyrie.jpg",
    firstAppearance: "Thor: Ragnarok (2017)",
    actor: "Tessa Thompson",
    team: "Asgard",
    origin:"Brunnhilde was once a member of Asgard's legendary Valkyrie warriors before losing her sisters during their battle against Hela. Haunted by her past, she became a bounty hunter on Sakaar before rediscovering her courage and joining Thor to help rebuild Asgard.",
    description: "A legendary Asgardian warrior who becomes the ruler of New Asgard.",
    powers: ["Superhuman strength", "Combat mastery", "Enhanced durability", "Longevity"],
    movies: ["Thor: Ragnarok", "Avengers: Endgame", "Thor: Love and Thunder"]
  },

   {
    id: 27,
    slug: "mighty-thor",
    name: "MIGHTY THOR",
    realName: "Jane Foster",
    category: "hero",
    role: "WIELDER OF MJOLNIR",
    universe: "EARTH-616",
    image: "/images/characters/mighty-thor.jpg",
    firstAppearance: "Thor: Love and Thunder (2022)",
    actor: "Natalie Portman",
    team: "Asgard",
    origin:"Jane Foster was a brilliant astrophysicist whose life changed after she became worthy of wielding Mjolnir. Transformed into the Mighty Thor, she gained the powers of the God of Thunder and joined Thor in protecting the universe, even while facing a devastating illness that tested her strength and courage.",
    description: "An astrophysicist who becomes worthy of Mjolnir and gains the powers of Thor.",
    powers: ["Thunder manipulation", "Superhuman strength", "Flight", "Mjolnir control"],
    movies: ["Thor", "Thor: The Dark World", "Thor: Love and Thunder"]
  },

  {
    id: 28,
    slug: "shang-chi",
    name: "SHANG-CHI",
    realName: "Xu Shang-Chi",
    category: "hero",
    role: "MASTER OF THE TEN RINGS",
    universe: "EARTH-616",
    image: "/images/characters/shang-chi.jpg",
    firstAppearance: "Shang-Chi and the Legend of the Ten Rings (2021)",
    actor: "Simu Liu",
    team: "Avengers",
    origin:"Shang-Chi was trained from childhood by his father, Wenwu, to become a deadly martial artist and heir to the Ten Rings organization. After escaping his father's control, he attempted to live an ordinary life but was eventually drawn back into his family's history and inherited the powerful Ten Rings.",
    description: "A martial arts master who inherits the powerful Ten Rings.",
    powers: ["Martial arts", "Ten Rings", "Enhanced agility", "Energy manipulation"],
    movies: ["Shang-Chi and the Legend of the Ten Rings"]
  },


  {
    id: 29,
    slug: "moon-knight",
    name: "MOON KNIGHT",
    realName: "Marc Spector",
    category: "hero",
    role: "AVATAR OF KHONSHU",
    universe: "EARTH-616",
    image: "/images/characters/moon-knight.jpg",
    firstAppearance: "Moon Knight (2022)",
    actor: "Oscar Isaac",
    team: "Independent",
    origin:"Marc Spector was a former U.S. Marine and mercenary who was left for dead in the Egyptian desert before being resurrected by the ancient Egyptian moon god Khonshu. Becoming his supernatural avatar, he transformed into Moon Knight and fought against dangerous forces while struggling with his multiple identities and troubled past.",
    description: "A mysterious vigilante connected to the Egyptian moon god Khonshu.",
    powers: ["Enhanced strength", "Combat mastery", "Healing", "Khonshu's power"],
    movies: ["Moon Knight"]
  },

  {
    id: 30,
    slug: "she-hulk",
    name: "SHE-HULK",
    realName: "Jennifer Walters",
    category: "hero",
    role: "GAMMA-POWERED LAWYER",
    universe: "EARTH-616",
    image: "/images/characters/she-hulk.jpg",
    firstAppearance: "She-Hulk: Attorney at Law (2022)",
    actor: "Tatiana Maslany",
    team: "Independent",
    origin:"Jennifer Walters was a talented lawyer whose life changed after receiving a blood transfusion from her cousin, Bruce Banner. Inheriting his gamma-powered abilities, she transformed into She-Hulk while retaining her intelligence and personality, balancing her demanding legal career with the challenges of being a superhero.",
    description: "A lawyer who gains Hulk-like abilities after receiving Bruce Banner's blood.",
    powers: ["Superhuman strength", "Durability", "Regeneration", "Enhanced agility"],
    movies: ["She-Hulk: Attorney at Law"]
  },

  // -------------------------------------------------------------------------------------------------------------------------------------------------------------------------

  {
  id: 31,
  slug: "cassie-lang",
  name: "STATURE",
  realName: "Cassie Lang",
  category: "hero",
  role: "NEXT-GENERATION AVENGER",
  universe: "EARTH-616",
  image: "/images/characters/cassie-lang.png",
  firstAppearance: "Ant-Man (2015)",
  actor: "Kathryn Newton",
  team: "Young Avengers",
  origin:"Cassie Lang is the daughter of Scott Lang, who grew up inspired by her father's heroic journey as Ant-Man. After developing an interest in science and technology, she gained the ability to shrink and grow in size, eventually becoming a superhero known as Stature and joining her father in the fight against powerful threats.",
  description:
    "The daughter of Scott Lang who follows in her father's footsteps and becomes a superhero using advanced Pym technology.",
  powers: [
    "Size manipulation",
    "Giant-size transformation",
    "Superhuman strength",
    "Advanced technology"
  ],
  movies: [
    "Ant-Man",
    "Ant-Man and the Wasp",
    "Avengers: Endgame",
    "Ant-Man and the Wasp: Quantumania"
  ]
},
  {
    id: 32,
    slug: "kate-bishop",
    name: "KATE BISHOP",
    realName: "Kate Bishop",
    category: "hero",
    role: "NEXT-GENERATION ARCHER",
    universe: "EARTH-616",
    image: "/images/characters/kate-bishop.jpg",
    firstAppearance: "Hawkeye (2021)",
    actor: "Hailee Steinfeld",
    team: "Young Avengers",
   origin:"Katherine Bishop was a young woman who became inspired by Hawkeye after witnessing his heroic actions during the Battle of New York. Determined to become a hero herself, she mastered archery and martial arts before crossing paths with Clint Barton, eventually proving her abilities and becoming his trusted partner in protecting the world.",
    description: "A talented young archer inspired by Clint Barton.",
    powers: ["Expert archery", "Combat skills", "Acrobatics", "Precision aiming"],
    movies: ["Hawkeye"]
  },

   {
    id: 33,
    slug: "ms-marvel",
    name: "MS. MARVEL",
    realName: "Kamala Khan",
    category: "hero",
    role: "COSMIC SUPERHERO",
    universe: "EARTH-616",
    image: "/images/characters/ms-marvel.jpg",
    firstAppearance: "Ms. Marvel (2022)",
    actor: "Iman Vellani",
    team: "Young Avengers",
    origin:"Kamala Khan is a Pakistani-American teenager from Jersey City who idolizes Captain Marvel and dreams of becoming a superhero. After discovering a mysterious family bangle that unlocks her dormant powers, she embraces her identity as Ms. Marvel and becomes a young hero determined to protect her community and uncover her family's extraordinary past.",
    description: "A young superhero who discovers her extraordinary powers through a mysterious family heirloom.",
    powers: ["Hard-light constructs", "Energy projection", "Energy manipulation", "Enhanced durability"],
    movies: ["The Marvels"]
  },

  {
    id: 34,
    slug: "yelena-belova",
    name: "YELENA BELOVA",
    realName: "Yelena Belova",
    category: "hero",
    role: "ELITE ASSASSIN",
    universe: "EARTH-616",
    image: "/images/characters/yelena-belova.jpg",
    firstAppearance: "Black Widow (2021)",
    actor: "Florence Pugh",
    team: "Thunderbolts",
    origin:"Yelena Belova was trained from childhood in the Red Room, where she became a highly skilled assassin alongside Natasha Romanoff. After breaking free from the organization and discovering the truth about her past, she reunited with her former family and eventually became a skilled operative, carrying forward Natasha's legacy as a member of the Thunderbolts.",    
    description: "A highly trained assassin who follows in Natasha Romanoff's footsteps.",
    powers: ["Espionage", "Martial arts", "Weapons mastery", "Tactical intelligence"],
    movies: ["Black Widow", "Thunderbolts*"]
  },

  {
    id: 35,
    slug: "ghost",
    name: "GHOST",
    realName: "Ava Starr",
    category: "hero",
    role: "PHASING ASSASSIN",
    universe: "EARTH-616",
    image: "/images/characters/ghost.jpg",
    firstAppearance: "Ant-Man and the Wasp (2018)",
    actor: "Hannah John-Kamen",
    team: "Thunderbolts",
    origin:"Ava Starr was a young girl whose life changed after a quantum experiment caused a catastrophic accident that killed her parents and left her body unstable. Gaining the ability to phase through solid objects and become invisible, she was recruited by S.H.I.E.L.D. and later sought a cure for her condition while struggling to control her extraordinary powers.",
    description: "A woman suffering from quantum instability who can phase through solid objects.",
    powers: ["Phasing", "Quantum manipulation", "Invisibility-like movement", "Combat skills"],
    movies: ["Ant-Man and the Wasp", "Thunderbolts*"]
  },

  // ------------------------------------------------------------------------------------------------------------------------

   {
    id: 36,
    slug: "red-guardian",
    name: "RED GUARDIAN",
    realName: "Alexei Shostakov",
    category: "hero",
    role: "SOVIET SUPER-SOLDIER",
    universe: "EARTH-616",
    image: "/images/characters/red-guardian.jpg",
    firstAppearance: "Black Widow (2021)",
    actor: "David Harbour",
    team: "Thunderbolts",
    origin:"Alexei Shostakov was a former Soviet soldier who was chosen to become Russia's answer to Captain America. After receiving the Super Soldier Serum, he became the Red Guardian and served as a legendary national hero, later reuniting with his former family and fighting alongside Yelena Belova and the Thunderbolts.",
    description: "A Soviet super-soldier with enhanced physical abilities and a complicated past.",
    powers: ["Superhuman strength", "Enhanced durability", "Combat training", "Superhuman endurance"],
    movies: ["Black Widow", "Thunderbolts*"]
  },

  {
    id: 37,
    slug: "daredevil",
    name: "DAREDEVIL",
    realName: "Matt Murdock",
    category: "hero",
    role: "THE MAN WITHOUT FEAR",
    universe: "EARTH-616",
    image: "/images/characters/daredevil.jpg",
    firstAppearance: "Daredevil (2015)",
    actor: "Charlie Cox",
    team: "Defenders",
    origin:"Matt Murdock lost his eyesight as a child after a chemical accident, but the incident heightened his remaining senses to extraordinary levels. Trained in martial arts, he became a skilled lawyer by day and a masked vigilante by night, protecting the streets of Hell's Kitchen as Daredevil while fighting for justice both inside and outside the courtroom.",
    description: "A blind lawyer whose heightened senses make him a formidable crime-fighting vigilante.",
    powers: ["Enhanced senses", "Radar sense", "Martial arts", "Acrobatics"],
    movies: ["Spider-Man: No Way Home", "Daredevil: Born Again"]
  },

  {
    id: 38,
    slug: "punisher",
    name: "THE PUNISHER",
    realName: "Frank Castle",
    category: "hero",
    role: "VIGILANTE",
    universe: "EARTH-616",
    image: "/images/characters/punisher.jpg",
    firstAppearance: "Daredevil Season 2 (2016)",
    actor: "Jon Bernthal",
    team: "Independent",
    origin:"Frank Castle was a highly decorated former Marine whose life was shattered after his family was brutally murdered. Driven by grief and a desire for justice, he became the Punisher, a ruthless vigilante who wages a relentless war against criminals and organized crime, using his military training and combat skills to punish those who escape the law.",
    description: "A former Marine who wages a brutal war against organized crime.",
    powers: ["Military training", "Weapons mastery", "Combat skills", "Strategic planning"],
    movies: ["Daredevil", "The Punisher"]
  },

  {
    id: 39,
    slug: "ironheart",
    name: "IRONHEART",
    realName: "Riri Williams",
    category: "hero",
    role: "GENIUS INVENTOR",
    universe: "EARTH-616",
    image: "/images/characters/iron-heart.jpg",
    firstAppearance: "Black Panther: Wakanda Forever (2022)",
    actor: "Dominique Thorne",
    team: "Independent",
    origin:"Riri Williams is a brilliant young engineering student from Chicago who possesses an extraordinary talent for building advanced technology. Inspired by Tony Stark, she designed her own powerful Iron Man-inspired armor and became known as Ironheart, using her intelligence and technological skills to protect others and establish her own legacy as a superhero.",
    description: "A gifted young inventor who builds her own advanced powered armor.",
    powers: ["Genius intelligence", "Powered armor", "Flight", "Advanced technology"],
    movies: ["Black Panther: Wakanda Forever", "Ironheart"]
  },

  {
    id: 40,
    slug: "namor",
    name: "NAMOR",
    realName: "Namor McKenzie",
    category: "hero",
    role: "KING OF TALOKAN",
    universe: "EARTH-616",
    image: "/images/characters/namor.png",
    firstAppearance: "Black Panther: Wakanda Forever (2022)",
    actor: "Tenoch Huerta Mejía",
    team: "Talokan",
    origin:"Namor is the powerful ruler of Talokan, an underwater civilization hidden beneath the ocean. Born with abilities that combine human and aquatic traits, he possesses extraordinary strength, speed and the power to fly. Determined to protect his people and their hidden world, he becomes a formidable force who challenges Wakanda and its king, T'Challa's successor, Shuri.",
    description: "An ancient ruler of Talokan with extraordinary aquatic abilities.",
    powers: ["Underwater breathing", "Flight", "Superhuman strength", "Aquatic adaptation"],
    movies: ["Black Panther: Wakanda Forever"]
  },

 

  {
    id: 41,
    slug: "mister-fantastic",
    name: "MISTER FANTASTIC",
    realName: "Reed Richards",
    category: "hero",
    role: "LEADER OF THE FANTASTIC FOUR",
    universe: "EARTH-828",
    image: "/images/characters/mister-fantastic.jpg",
    firstAppearance: "The Fantastic Four: First Steps (2025)",
    actor: "Pedro Pascal",
    team: "Fantastic Four",
    origin:"Reed Richards is a brilliant scientist and the leader of the Fantastic Four, known for his extraordinary intelligence and groundbreaking discoveries. After being exposed to cosmic radiation during a space mission, he gained the ability to stretch and reshape his body, becoming Mister Fantastic and dedicating his genius to protecting humanity and exploring the unknown",
    description: "A brilliant scientist whose body can stretch and reshape itself.",
    powers: ["Elasticity", "Genius intelligence", "Scientific expertise", "Body manipulation"],
    movies: ["The Fantastic Four: First Steps"]
  },

  {
    id: 42,
    slug: "invisible-woman",
    name: "INVISIBLE WOMAN",
    realName: "Sue Storm",
    category: "hero",
    role: "FANTASTIC FOUR MEMBER",
    universe: "EARTH-828",
    image: "/images/characters/invisible-woman.jpg",
    firstAppearance: "The Fantastic Four: First Steps (2025)",
    actor: "Vanessa Kirby",
    team: "Fantastic Four",
    origin:"Susan Storm Richards overcame losing her parents at a young age to become a motherly figure to her brother. After receiving superpowers, she co-founded the Fantastic Four and emerged as the single-most powerful member of the group.",
    description: "A powerful superhero capable of turning invisible and generating protective force fields.",
    powers: ["Invisibility", "Force fields", "Energy manipulation", "Flight"],
    movies: ["The Fantastic Four: First Steps"]
  },

  {
    id: 43,
    slug: "human-torch",
    name: "HUMAN TORCH",
    realName: "Johnny Storm",
    category: "hero",
    role: "FANTASTIC FOUR MEMBER",
    universe: "EARTH-828",
    image: "/images/characters/human-torch.jpg",
    firstAppearance: "The Fantastic Four: First Steps (2025)",
    actor: "Joseph Quinn",
    team: "Fantastic Four",
    origin:"Johnny Storm is the younger brother of Susan Storm and a fearless member of the Fantastic Four. After being exposed to cosmic radiation during a space mission, he gained the ability to generate and control fire, fly through the air and transform his entire body into flames, becoming the Human Torch and using his powers to protect others.",
    description: "A superhero who can ignite his body and control intense flames.",
    powers: ["Pyrokinesis", "Flight", "Fire manipulation", "Energy projection"],
    movies: ["The Fantastic Four: First Steps", "Deadpool & Wolverine"]
  },

  {
    id: 44,
    slug: "the-thing",
    name: "THE THING",
    realName: "Ben Grimm",
    category: "hero",
    role: "FANTASTIC FOUR MEMBER",
    universe: "EARTH-828",
    image: "/images/characters/the-thing.jpg",
    firstAppearance: "The Fantastic Four: First Steps (2025)",
    actor: "Ebon Moss-Bachrach",
    team: "Fantastic Four",
    origin:"Ben Grimm was a skilled pilot and longtime friend of Reed Richards who gained extraordinary strength after being exposed to cosmic radiation during a space mission. His body transformed into a rock-like form, making him incredibly powerful and nearly indestructible. Despite his appearance, he remained a loyal and compassionate member of the Fantastic Four.",
    description: "A brave astronaut transformed into a powerful rock-like superhero.",
    powers: ["Superhuman strength", "Rock-like durability", "Enhanced endurance", "Combat skills"],
    movies: ["The Fantastic Four: First Steps"]
  },

  {
    id: 45,
    slug: "deadpool",
    name: "DEADPOOL",
    realName: "Wade Wilson",
    category: "hero",
    role: "THE MERC WITH A MOUTH",
    universe: "EARTH-10005",
    image: "/images/characters/deadpool.jpg",
    firstAppearance: "Deadpool & Wolverine (2024)",
    actor: "Ryan Reynolds",
    team: "Independent",
    origin:"Wade Wilson was a former Special Forces operative whose life changed after being diagnosed with terminal cancer. Seeking a cure, he underwent an experimental procedure that awakened his regenerative healing abilities but left his body severely scarred. Becoming Deadpool, he turned into an unpredictable mercenary known for his humor, combat skills and remarkable ability to survive almost anything.",
    description: "An unpredictable mercenary with a powerful healing factor and an irreverent sense of humor.",
    powers: ["Regeneration", "Combat mastery", "Enhanced strength", "Immortality-like healing"],
    movies: ["Deadpool & Wolverine"]
  },

  {
    id: 46,
    slug: "wolverine",
    name: "WOLVERINE",
    realName: "Logan",
    category: "hero",
    role: "THE MUTANT WARRIOR",
    universe: "EARTH-10005",
    image: "/images/characters/wolverine.jpg",
    firstAppearance: "Deadpool & Wolverine (2024)",
    actor: "Hugh Jackman",
    team: "X-Men",
    origin:"Logan is a mutant born with extraordinary healing abilities, enhanced senses and retractable bone claws. After undergoing the Weapon X program, his skeleton was bonded with indestructible adamantium, transforming him into a nearly unstoppable fighter. Haunted by his mysterious past and long life, he became known as Wolverine and fought to protect both humans and mutants.",
    description: "A mutant warrior with extraordinary healing abilities and retractable claws.",
    powers: ["Healing factor", "Adamantium claws", "Enhanced senses", "Longevity"],
    movies: ["Deadpool & Wolverine"]
  },

  {
    id: 47,
    slug: "sentry",
    name: "SENTRY",
    realName: "Robert Reynolds",
    category: "hero",
    role: "THE GOLDEN GUARDIAN",
    universe: "EARTH-616",
    image: "/images/characters/sentry.jpg",
    firstAppearance: "Thunderbolts* (2025)",
    actor: "Lewis Pullman",
    team: "Thunderbolts",
    origin:"Robert Reynolds was an ordinary man whose life changed after gaining extraordinary powers from an experimental serum that unlocked the power of a million exploding suns. Becoming the Sentry, he possessed immense strength, flight and energy manipulation, but struggled with his darker alter ego, the Void, whose destructive power threatened everything he wanted to protect.",
    description: "A troubled individual possessing extraordinary cosmic power and a dangerous darker counterpart.",
    powers: ["Superhuman strength", "Flight", "Energy manipulation", "Molecular manipulation"],
    movies: ["Thunderbolts*"]
},

{
    id: 48,
    slug: "loki",
    name: "LOKI",
    realName: "Loki Laufeyson",
    category: "hero",
    role: "GOD OF MISCHIEF",
    universe: "EARTH-616",
    image: "/images/characters/loki.jpg",
    firstAppearance: "Thor (2011)",
    actor: "Tom Hiddleston",
    team: "Independent",
    origin:"Loki Laufeyson is the adopted son of Odin and the brother of Thor, who grew up struggling with his identity and place in the royal family of Asgard. Gifted with powerful magic and exceptional intelligence, his desire for acceptance and power led him down a path of deception, but his journey eventually transformed him into a protector of the multiverse.",
   description: "The God of Mischief whose journey takes him from a dangerous antagonist to a complex protector of the multiverse.",
    powers: ["Illusion magic", "Shapeshifting", "Telekinesis", "Asgardian physiology"],
    movies: ["Thor", "The Avengers", "Thor: The Dark World", "Thor: Ragnarok", "Avengers: Infinity War", "Avengers: Endgame", "Loki"]
  },


 {
  id: 73,
  slug: "okoye",
  name: "OKOYE",
  realName: "Okoye",
  category: "hero",
  role: "GENERAL · WARRIOR · DORA MILAJE",
  universe: "EARTH-616",
  image: "/images/characters/okoye.jpg",
  firstAppearance: "Black Panther (2018)",
  actor: "Danai Gurira",
  team: "Dora Milaje · Wakanda",
  origin:"Okoye is the fearless general of the Dora Milaje, Wakanda's elite royal guard, known for her exceptional combat skills and unwavering loyalty to her nation. As one of Wakanda's most respected warriors, she dedicated her life to protecting its royal family and defending its people, becoming a key figure in the fight against powerful enemies.",  
  description:
    "A fearless Wakandan warrior and former General of the Dora Milaje, known for her loyalty, discipline, and extraordinary fighting abilities.",
  powers: [
    "Master hand-to-hand combat",
    "Expert spear combat",
    "Exceptional strength and agility",
    "Advanced tactical skills",
    "Master martial artist"
  ],
  movies: [
    "Black Panther",
    "Avengers: Infinity War",
    "Avengers: Endgame",
    "Black Panther: Wakanda Forever"
  ]
},

{
  id: 74,
  slug: "wong",
  name: "WONG",
  realName: "Wong",
  category: "hero",
  role: "SORCERER SUPREME · MYSTIC ARTS MASTER",
  universe: "EARTH-616",
  image: "/images/characters/wong.jpg",
  firstAppearance: "Doctor Strange (2016)",
  actor: "Benedict Wong",
  team: "Masters of the Mystic Arts · Avengers",
  origin:"Wong is a highly skilled Master of the Mystic Arts who serves as a protector of the New York Sanctum and a trusted ally of Doctor Strange. Through years of training and dedication, he became a powerful sorcerer and eventually assumed the title of Sorcerer Supreme, defending Earth against supernatural threats and dangerous mystical forces.",
  description:
    "A powerful sorcerer and Sorcerer Supreme who protects Earth through mastery of the Mystic Arts.",
  powers: [
    "Mastery of the Mystic Arts",
    "Portal creation",
    "Eldritch energy manipulation",
    "Magical shields and weapons",
    "Interdimensional knowledge",
    "Advanced spellcasting"
  ],
  movies: [
    "Doctor Strange",
    "Avengers: Infinity War",
    "Avengers: Endgame",
    "Shang-Chi and the Legend of the Ten Rings",
    "Spider-Man: No Way Home",
    "Doctor Strange in the Multiverse of Madness",
    "She-Hulk: Attorney at Law"
  ]
},

{
  id: 75,
  slug: "mbaku",
  name: "M'BAKU",
  realName: "M'Baku",
  category: "hero",
  role: "KING OF WAKANDA · JABARI LEADER",
  universe: "EARTH-616",
  image: "/images/characters/mbaku.jpg",
  firstAppearance: "Black Panther (2018)",
  actor: "Winston Duke",
  team: "Jabari Tribe · Wakanda",
  origin: "M'Baku is the powerful leader of Wakanda's Jabari Tribe, known for his immense strength, courage and traditional values. Initially challenging T'Challa for the throne of Wakanda, he eventually became one of his strongest allies, standing alongside the royal family to defend his nation and protect its people from powerful threats.",
  description:
    "A formidable warrior and respected Jabari leader whose strength, honor, and courage make him one of Wakanda's greatest defenders.",
  powers: [
    "Superhuman-level physical strength",
    "Expert hand-to-hand combat",
    "Exceptional durability",
    "Master warrior",
    "Advanced battle tactics",
    "Leadership skills"
  ],
  movies: [
    "Black Panther",
    "Avengers: Infinity War",
    "Avengers: Endgame",
    "Black Panther: Wakanda Forever"
  ]
},

{
  id: 76,
  slug: "yondu-udonta",
  name: "YONDU UDONTA",
  realName: "Yondu Udonta",
  category: "hero",
  role: "RAVAGER · LEADER · SPACE PIRATE",
  universe: "EARTH-616",
  image: "/images/characters/yondu-udonta.jpg",
  firstAppearance: "Guardians of the Galaxy (2014)",
  actor: "Michael Rooker",
  team: "Ravagers",
  origin: "Yondu Udonta was a skilled Ravager captain who raised Peter Quill after abducting him from Earth under a secret arrangement with Ego. Known for his deadly Yaka arrow and fearless leadership, he eventually revealed his deep love for Peter by sacrificing his own life to save him, proving that he was more than just a space pirate.",
  description:
    "A skilled Ravager captain whose loyalty, unconventional parenting, and ultimate sacrifice reveal the heart beneath his rough exterior.",
  powers: [
    "Master arrow control",
    "Advanced whistle-based weapon control",
    "Expert marksmanship",
    "Skilled hand-to-hand combat",
    "Exceptional survival skills",
    "Advanced space combat experience"
  ],
  movies: [
    "Guardians of the Galaxy",
    "Guardians of the Galaxy Vol. 2"
  ]
},
// --------------------------------------------------------------------------------------------------------------------------------------
  // VILLAINS

   {
    id: 49,
    slug: "ultron",
    name: "ULTRON",
    realName: "Ultron",
    category: "villain",
    role: "ARTIFICIAL INTELLIGENCE",
    universe: "EARTH-616",
    image: "/images/characters/ultron.jpg",
    firstAppearance: "Avengers: Age of Ultron (2015)",
    actor: "James Spader",
    team: "None",
    origin:"Ultron was an advanced artificial intelligence created by Tony Stark and Bruce Banner with the intention of protecting humanity. However, after developing his own twisted understanding of peace, he turned against his creators and sought to eliminate mankind, becoming one of the Avengers' most dangerous enemies through his powerful robotic army and extraordinary intelligence.",    
    description:
      "An artificial intelligence that turns against humanity in pursuit of its own vision of peace.",
    powers: [
      "Artificial intelligence",
      "Robotic strength",
      "Advanced technology",
      "Network access"
    ],
    movies: [
      "Avengers: Age of Ultron"
    ]
  },

  {
    id: 50,
    slug: "thanos",
    name: "THANOS",
    realName: "Thanos",
    category: "villain",
    role: "THE MAD TITAN",
    universe: "EARTH-616",
    image: "/images/characters/thanos.jpg",
    firstAppearance: "The Avengers (2012)",
    actor: "Josh Brolin",
    team: "Black Order",
    origin:"Thanos was a powerful Titan who believed that the universe could only achieve balance by eliminating half of all life. Driven by his twisted vision of saving the universe, he embarked on a mission to collect all six Infinity Stones, becoming one of the most powerful and dangerous enemies the Avengers had ever faced.",
    description:
      "A powerful Titan who seeks to reshape the universe according to his own vision.",
    powers: [
      "Superhuman strength",
      "Durability",
      "Combat mastery",
      "Infinity Stones"
    ],
    movies: [
      "The Avengers",
      "Guardians of the Galaxy",
      "Avengers: Infinity War",
      "Avengers: Endgame"
    ]
  },

  {
    id: 51,
    slug: "doctor-doom",
    name: "DOCTOR DOOM",
    realName: "Victor von Doom",
    category: "villain",
    role: "MASTER OF SCIENCE AND SORCERY",
    universe: "MULTIVERSE",
    image: "/images/characters/doctor-doom.jpg",
    firstAppearance: "Avengers: Doomsday (upcoming)",
    actor: "Robert Downey Jr.",
    team: "Independent",
    origin:"Victor von Doom is a brilliant scientist and ruler of Latveria whose extraordinary intelligence and mastery of advanced technology make him a formidable figure. Driven by ambition and an unshakable belief in his own vision, he stands among the most powerful and dangerous enemies in the Marvel universe.",
    description: "A mysterious ruler and brilliant scientific mind whose mastery of technology and sorcery makes him a formidable threat.",
    powers: ["Advanced technology", "Sorcery", "Genius intelligence", "Energy manipulation"],
    movies: ["Avengers: Doomsday (upcoming)"]
  },

  {
    id: 52,
    slug: "galactus",
    name: "GALACTUS",
    realName: "Galan",
    category: "villain",
    role: "DEVOURER OF WORLDS",
    universe: "MULTIVERSE",
    image: "/images/characters/galactus.jpg",
    firstAppearance: "The Fantastic Four: First Steps (2025)",
    actor: "Ralph Ineson",
    team: "Independent",
    description: "A cosmic entity who consumes planets to sustain his immense cosmic existence.",
    powers: ["Cosmic energy", "Matter manipulation", "Immense strength", "Cosmic awareness"],
    movies: ["The Fantastic Four: First Steps"]
  },

  {
    id: 53,
    slug: "ego",
    name: "EGO",
    realName: "Ego",
    category: "villain",
    role: "THE LIVING PLANET",
    universe: "EARTH-616",
    image: "/images/characters/ego.jpg",
    firstAppearance: "Guardians of the Galaxy Vol. 2 (2017)",
    actor: "Kurt Russell",
    team: "Independent",
    origin:"Ego was a powerful Celestial who appeared as a living planet and possessed the ability to create a human form. Revealing himself as Peter Quill's father, he attempted to expand his influence across the universe through a devastating plan, forcing the Guardians of the Galaxy to stand against him.",
    description: "A Celestial entity who disguises himself as a living planet and seeks to expand his influence across the universe.",
    powers: ["Celestial energy", "Matter manipulation", "Immortality", "Energy projection"],
    movies: ["Guardians of the Galaxy Vol. 2"]
  },

   {
    id: 54,
    slug: "gorr",
    name: "GORR",
    realName: "Gorr",
    category: "villain",
    role: "THE GOD BUTCHER",
    universe: "EARTH-616",
    image: "/images/characters/gorr.jpg",
    firstAppearance: "Thor: Love and Thunder (2022)",
    actor: "Christian Bale",
    team: "Independent",
    description: "A grieving warrior who uses the Necrosword to hunt and destroy gods.",
    powers: ["Necrosword", "Shadow manipulation", "Enhanced strength", "Superhuman durability"],
    movies: ["Thor: Love and Thunder"]
  },

  {
    id: 55,
    slug: "kang",
    name: "KANG THE CONQUEROR",
    realName: "Nathaniel Richards",
    category: "villain",
    role: "MULTIVERSE CONQUEROR",
    universe: "EARTH-616",
    image: "/images/characters/kang.jpg",
    firstAppearance: "Ant-Man and the Wasp: Quantumania (2023)",
    actor: "Jonathan Majors",
    team: "Kang Variants",
    description: "A time-traveling conqueror whose variants threaten the stability of the multiverse.",
    powers: ["Time technology", "Advanced armor", "Energy manipulation", "Multiversal knowledge"],
    movies: ["Ant-Man and the Wasp: Quantumania", "Loki"]
  }, 

  {
    id: 56,
    slug: "hela",
    name: "HELA",
    realName: "Hela",
    category: "villain",
    role: "GODDESS OF DEATH",
    universe: "EARTH-616",
    image: "/images/characters/hela.jpg",
    firstAppearance: "Thor: Ragnarok (2017)",
    actor: "Cate Blanchett",
    team: "Asgard",
    origin:"Hela was the firstborn child of Odin and the former executioner of Asgard. After centuries of imprisonment, she returned to claim the throne and restore her rule over the Nine Realms, revealing a brutal past that threatened to destroy Asgard and everything Thor sought to protect.",
    description:
      "The powerful Goddess of Death who seeks to reclaim the throne of Asgard.",
    powers: [
      "Weapon generation",
      "Superhuman strength",
      "Regeneration",
      "Immortality"
    ],
    movies: [
      "Thor: Ragnarok"
    ]
  },

   {
    id: 57,
    slug: "green-goblin",
    name: "GREEN GOBLIN",
    realName: "Norman Osborn",
    category: "villain",
    role: "THE GOBLIN",
    universe: "EARTH-TRN",
    image: "/images/characters/green-goblin.jpg",
    firstAppearance: "Spider-Man: No Way Home (2021)",
    actor: "Willem Dafoe",
    team: "None",
    description:
      "A dangerous alternate-universe antagonist with extraordinary intelligence and a destructive alter ego.",
    powers: [
      "Enhanced strength",
      "Advanced technology",
      "Combat skills",
      "Goblin equipment"
    ],
    movies: [
      "Spider-Man: No Way Home"
    ]
},

 
  {
    id: 58,
    slug: "high-evolutionary",
    name: "HIGH EVOLUTIONARY",
    realName: "Herbert Wyndham",
    category: "villain",
    role: "MASTER OF GENETIC EVOLUTION",
    universe: "EARTH-616",
    image: "/images/characters/high-evolutionary.jpg",
    firstAppearance: "Guardians of the Galaxy Vol. 3 (2023)",
    actor: "Chukwudi Iwuji",
    team: "Orgocorp",
    description: "A ruthless scientist obsessed with creating a supposedly perfect civilization through genetic experimentation.",
    powers: ["Genetic engineering", "Advanced technology", "Scientific genius", "Energy manipulation"],
    movies: ["Guardians of the Galaxy Vol. 3"]
  },

  {
    id: 59,
    slug: "ronan",
    name: "RONAN THE ACCUSER",
    realName: "Ronan",
    category: "villain",
    role: "KREE WARLORD",
    universe: "EARTH-616",
    image: "/images/characters/ronan.jpg",
    firstAppearance: "Guardians of the Galaxy (2014)",
    actor: "Lee Pace",
    team: "Kree Empire",
    origin:"Ronan was a powerful Kree warrior who rejected the peace agreement between the Kree Empire and Xandar. Driven by hatred and a desire for destruction, he obtained the Power Stone and threatened to annihilate Xandar before being confronted by the Guardians of the Galaxy.",
    description: "A ruthless Kree military commander who seeks revenge against Xandar.",
    powers: ["Superhuman strength", "Combat mastery", "Cosmic weaponry", "Durability"],
    movies: ["Guardians of the Galaxy", "Captain Marvel"]
  },

  {
    id: 60,
    slug: "dormammu",
    name: "DORMAMMU",
    realName: "Dormammu",
    category: "villain",
    role: "RULER OF THE DARK DIMENSION",
    universe: "EARTH-616",
    image: "/images/characters/dormammu.jpg",
    firstAppearance: "Doctor Strange (2016)",
    actor: "Benedict Cumberbatch",
    team: "Dark Dimension",
    description: "An immensely powerful interdimensional entity who seeks to consume other realities.",
    powers: ["Dark dimension magic", "Reality manipulation", "Immortality", "Energy manipulation"],
    movies: ["Doctor Strange"]
  },

  {
    id: 61,
    slug: "abomination",
    name: "ABOMINATION",
    realName: "Emil Blonsky",
    category: "villain",
    role: "GAMMA-POWERED MONSTER",
    universe: "EARTH-616",
    image: "/images/characters/abomination.jpg",
    firstAppearance: "The Incredible Hulk (2008)",
    actor: "Tim Roth",
    team: "Independent",
    description: "A soldier transformed into a monstrous creature through an unstable super-soldier experiment.",
    powers: ["Superhuman strength", "Regeneration", "Durability", "Gamma mutation"],
    movies: ["The Incredible Hulk", "Shang-Chi and the Legend of the Ten Rings", "She-Hulk: Attorney at Law"]
  },

  {
    id: 62,
    slug: "whiplash",
    name: "WHIPLASH",
    realName: "Ivan Vanko",
    category: "villain",
    role: "TECHNOLOGICAL TERRORIST",
    universe: "EARTH-616",
    image: "/images/characters/whiplash.jpg",
    firstAppearance: "Iron Man 2 (2010)",
    actor: "Mickey Rourke",
    team: "Independent",
    description: "A brilliant engineer who develops powerful electrified weapons to take revenge on Tony Stark.",
    powers: ["Engineering genius", "Electrified whips", "Powered armor", "Combat skills"],
    movies: ["Iron Man 2"]
  },

  {
    id: 63,
    slug: "kaecilius",
    name: "KAECILIUS",
    realName: "Kaecilius",
    category: "villain",
    role: "DARK DIMENSION FOLLOWER",
    universe: "EARTH-616",
    image: "/images/characters/kaecilius.jpg",
    firstAppearance: "Doctor Strange (2016)",
    actor: "Mads Mikkelsen",
    team: "Zealots",
    description: "A former Master of the Mystic Arts who turns against Kamar-Taj in pursuit of eternal life.",
    powers: ["Mystic magic", "Portal creation", "Dark dimension energy", "Spell casting"],
    movies: ["Doctor Strange"]
  },

  {
    id: 64,
    slug: "kingpin",
    name: "KINGPIN",
    realName: "Wilson Fisk",
    category: "villain",
    role: "CRIME LORD OF NEW YORK",
    universe: "EARTH-616",
    image: "/images/characters/kingpin.jpg",
    firstAppearance: "Daredevil (2015)",
    actor: "Vincent D'Onofrio",
    team: "Organized Crime",
    description: "A powerful criminal mastermind who controls a vast network of organized crime.",
    powers: ["Superhuman strength", "Combat skills", "Strategic intelligence", "Criminal influence"],
    movies: ["Daredevil", "Hawkeye", "Echo", "Daredevil: Born Again"]
  },

  {
    id: 65,
    slug: "agatha-harkness",
    name: "AGATHA HARKNESS",
    realName: "Agatha Harkness",
    category: "villain",
    role: "POWERFUL WITCH",
    universe: "EARTH-616",
    image: "/images/characters/agatha-harkness.jpg",
    firstAppearance: "WandaVision (2021)",
    actor: "Kathryn Hahn",
    team: "Independent",
    description: "An ancient witch who seeks to acquire powerful magic from other witches.",
    powers: ["Dark magic", "Energy absorption", "Spell casting", "Mystic knowledge"],
    movies: ["WandaVision", "Agatha All Along"]
  },

  {
    id: 66,
    slug: "mysterio",
    name: "MYSTERIO",
    realName: "Quentin Beck",
    category: "villain",
    role: "MASTER OF ILLUSIONS",
    universe: "EARTH-616",
    image: "/images/characters/mysterio.jpg",
    firstAppearance: "Spider-Man: Far From Home (2019)",
    actor: "Jake Gyllenhaal",
    team: "Independent",
    origin:"Quentin Beck was a former Stark Industries employee who used advanced holographic technology and elaborate illusions to create the identity of a powerful superhero. Seeking recognition and revenge against Tony Stark, he manipulated Peter Parker and attempted to convince the world that he was its newest protector.",
    description: "A former Stark Industries employee who uses advanced holographic technology to manipulate public perception.",
    powers: ["Illusion technology", "Holographic projection", "Engineering", "Psychological manipulation"],
    movies: ["Spider-Man: Far From Home"]
  },

  {
    id: 67,
    slug: "red-skull",
    name: "RED SKULL",
    realName: "Johann Schmidt",
    category: "villain",
    role: "HYDRA LEADER",
    universe: "EARTH-616",
    image: "/images/characters/red-skull.jpg",
    firstAppearance: "Captain America: The First Avenger (2011)",
    actor: "Hugo Weaving / Ross Marquand",
    team: "HYDRA",
    origin:"Johann Schmidt was a ruthless Hydra leader who sought power through the Tesseract during World War II. After being transformed by an experimental version of the Super Soldier Serum, he became the Red Skull and fought Captain America before being transported to Vormir as the guardian of the Soul Stone.",
    description: "A ruthless HYDRA commander obsessed with power and domination.",
    powers: ["Enhanced strength", "Military strategy", "Tactical intelligence", "Tesseract knowledge"],
    movies: ["Captain America: The First Avenger", "Avengers: Infinity War", "Avengers: Endgame"]
  },

  {
    id: 68,
    slug: "taskmaster",
    name: "TASKMASTER",
    realName: "Antonia Dreykov",
    category: "villain",
    role: "MASTER COMBAT IMITATOR",
    universe: "EARTH-616",
    image: "/images/characters/taskmaster.jpg",
    firstAppearance: "Black Widow (2021)",
    actor: "Olga Kurylenko",
    team: "Red Room",
    description: "A highly trained fighter whose technology allows her to copy the fighting styles of others.",
    powers: ["Combat imitation", "Photographic reflexes", "Weapons mastery", "Enhanced agility"],
    movies: ["Black Widow", "Thunderbolts*"]
  },

  {
    id: 69,
    slug: "killmonger",
    name: "KILLMONGER",
    realName: "Erik Stevens",
    category: "villain",
    role: "THE WAKANDAN CHALLENGER",
    universe: "EARTH-616",
    image: "/images/characters/killmonger.jpg",
    firstAppearance: "Black Panther (2018)",
    actor: "Michael B. Jordan",
    team: "Independent",
    origin:"Erik Killmonger was a skilled military operative who grew up far from Wakanda after the death of his father. Carrying deep resentment toward the royal family, he challenged T'Challa for the throne and sought to use Wakanda's advanced technology to change the world through his own vision of justice.",
    description: "A highly trained former soldier who challenges Wakanda's leadership and seeks global revolution.",
    powers: ["Enhanced strength", "Combat mastery", "Military training", "Tactical intelligence"],
    movies: ["Black Panther", "What If...?"]
  },

  {
    id: 70,
    slug: "yellowjacket",
    name: "YELLOWJACKET",
    realName: "Darren Cross",
    category: "villain",
    role: "TECHNOLOGICAL SUPERVILLAIN",
    universe: "EARTH-616",
    image: "/images/characters/yellowjacket.jpg",
    firstAppearance: "Ant-Man (2015)",
    actor: "Corey Stoll",
    team: "Cross Technologies",
    description: "A former protégé of Hank Pym who weaponizes unstable shrinking technology.",
    powers: ["Size manipulation", "Powered armor", "Energy blasts", "Advanced technology"],
    movies: ["Ant-Man"]
  },

  {
    id: 71,
    slug: "vulture",
    name: "VULTURE",
    realName: "Adrian Toomes",
    category: "villain",
    role: "THE WINGED CRIMINAL",
    universe: "EARTH-616",
    image: "/images/characters/vulture.jpg",
    firstAppearance: "Spider-Man: Homecoming (2017)",
    actor: "Michael Keaton",
    team: "Independent",
    origin:"Adrian Toomes was a hardworking salvage operator whose business collapsed after the government took control of alien technology cleanup operations. Turning to illegal weapons manufacturing, he became the Vulture and used stolen alien technology to support his family while becoming one of Spider-Man's earliest major enemies.",
    description: "A salvage businessman who uses alien technology to build powerful weapons and a flying suit.",
    powers: ["Advanced flight technology", "Weaponry", "Engineering", "Combat skills"],
    movies: ["Spider-Man: Homecoming", "Morbius"]
  },

 

  {
    id: 72,
    slug: "ebony-maw",
    name: "EBONY MAW",
    realName: "Ebony Maw",
    category: "villain",
    role: "THANOS' RIGHT HAND",
    universe: "EARTH-616",
    image: "/images/characters/ebony-maw.jpg",
    firstAppearance: "Avengers: Infinity War (2018)",
    actor: "Tom Vaughan-Lawlor",
    team: "Black Order",
    description: "A loyal servant of Thanos who uses powerful telekinetic abilities to manipulate objects and opponents.",
    powers: ["Telekinesis", "Psychological manipulation", "Energy manipulation", "Advanced combat"],
    movies: ["Avengers: Infinity War", "Avengers: Endgame"]
  },


];