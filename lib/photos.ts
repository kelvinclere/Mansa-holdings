/**
 * Photography registry. All photos are from Unsplash (free to use under the
 * Unsplash License). Credits are listed on the /credits page.
 *
 * Listings on this site are demonstration listings: photos illustrate the
 * type of property and are not photos of the specific listed property.
 */
export type Photo = {
  src: string;
  alt: string;
  by: string;
  username: string;
};

const u = (id: string) => `https://images.unsplash.com/${id}`;

function p(id: string, alt: string, by: string, username: string): Photo {
  return { src: u(id), alt, by, username };
}

export const photos = {
  // Residential exteriors
  glowVilla: p("photo-1748063578185-3d68121b11ff", "Contemporary two-storey villa lit at dusk", "Arthur Baudry", "bipow"),
  duskMansion: p("photo-1706808849780-7a04fbac83ef", "Contemporary mansion with swimming pool at dusk", "Salman Saqib", "salmansaqib"),
  whiteVilla: p("photo-1670589953903-b4e2f17a70a9", "Modern white villa with an infinity pool", "Salman Saqib", "salmansaqib"),
  nairobiApartments: p("photo-1630241466166-22e43156d8c0", "Residential apartment block set in landscaped gardens", "Erfan Hussain", "efraan1"),
  coastVilla: p("photo-1688496761159-e9df8bf438a8", "Coastal villa with pool and tropical garden on the Kenyan coast", "Yash Shah", "yash_shah"),
  modernHouse: p("photo-1721815693498-cc28507c0ba2", "Modern family house with timber and stone facade", "Naksha Banwao", "nakshabanwao"),
  townhouses: p("photo-1738796027443-b8d03fd07298", "Row of modern townhouses", "Precious Madubuike", "preciousm"),
  bungalow: p("photo-1625664705604-2731f327e27b", "Single-storey bungalow with a wide lawn", "David Ouma", "da13"),
  mediterraneanVilla: p("photo-1600596542815-ffad4c1539a9", "Villa with swimming pool and landscaped garden", "Frames For Your Heart", "framesforyourheart"),
  poolVilla: p("photo-1613977257363-707ba9348227", "White villa with pool and outdoor lounge", "John Fornander", "johnfo"),
  coastResort: p("photo-1579005318686-5a86bbb3bf03", "Pool deck framed by palm trees on the coast", "Oluwatobi Akindunjoye", "oluwatobimayowa"),
  coastApartments: p("photo-1758117638416-b083ab7d7228", "Low-rise apartment building with pool and palm trees", "Dwayne Joe", "spliff_dj_joe"),
  thatchPool: p("photo-1758117638619-42ab7021183b", "Thatched pavilion beside a tropical swimming pool", "Dwayne Joe", "spliff_dj_joe"),
  duskHouse: p("photo-1757524492552-d47a66a2b63e", "Family house with large windows at dusk", "Michael Brown", "vettexan"),
  palmApartments: p("photo-1651151084802-867d6a55dd25", "Apartment building behind palm trees in Nairobi", "Kevin Menya", "kevmenya"),
  whiteApartments: p("photo-1665986128984-a7db44a86186", "White mid-rise apartment building with trees", "Isaac Mugwe", "izakmugwe"),
  poolLoungers: p("photo-1721989518229-3e84837fc398", "Pool terrace with loungers and an umbrella", "Sanju Pandita", "spxclicks"),
  poolTerrace: p("photo-1721222204632-bf9abe6f023f", "Chaise lounges beside a private pool", "Sanju Pandita", "spxclicks"),

  // Residential interiors
  luxuryLounge: p("photo-1780257562941-d9a6923befa1", "Luxury living room with marble floor", "Poojan Thanekar", "poojanclicks"),
  luxuryLounge2: p("photo-1780257562963-3389a4105371", "Spacious formal lounge with warm lighting", "Poojan Thanekar", "poojanclicks"),
  doubleHeight: p("photo-1776362355123-ca966d36e29c", "Double-height living room with a feature staircase", "Aalo Lens", "aalolens"),
  penthouseLiving: p("photo-1642976975710-1d8890dbf5ab", "Penthouse living area with glass balustrade", "Valton Myrtaj", "valtonmyrtaj"),
  penthouseLounge: p("photo-1611755489400-3c53602ab783", "Penthouse lounge with city views", "Blvck Paris", "blvckparis"),
  brightLounge: p("photo-1560448204-e02f11c3d0e2", "Bright sitting room with beige sofas", "Francesca Tosolini", "fromitaly"),
  homeGym: p("photo-1758448756350-3d0eec02ba37", "Residents' gym with city views", "Aalo Lens", "aalolens"),
  westlandsLiving: p("photo-1658218635253-64728f6234be", "Furnished apartment living room in Westlands, Nairobi", "Cytonn Photography", "cytonn_photography"),
  westlandsBedroom: p("photo-1658218729615-167c32d70537", "Furnished apartment bedroom in Westlands, Nairobi", "Cytonn Photography", "cytonn_photography"),
  diningNook: p("photo-1632830226113-bc450c477697", "Open-plan kitchen and dining area", "Mustafa Omar", "mustafa_omar"),
  bedside: p("photo-1632830485299-c4bb1f31724a", "Bedroom detail with bedside lamp", "Mustafa Omar", "mustafa_omar"),
  masterBedroom: p("photo-1616594039964-ae9021a400a0", "Master bedroom with upholstered bed", "Spacejoy", "spacejoy"),
  greyBedroom: p("photo-1615874959474-d609969a20ed", "Calm bedroom with grey linen", "Spacejoy", "spacejoy"),
  sunlitBedroom: p("photo-1616486029423-aaa4789e8c9a", "Sunlit bedroom with a leather bench", "Spacejoy", "spacejoy"),
  whiteBedroom: p("photo-1595526114035-0d45ed16cfbf", "Bedroom with white linen", "Lotus Design N Print", "lotusdnp"),
  cosyBedroom: p("photo-1774578342100-f779e988c83d", "Cosy bedroom with bedside table", "Franco Debartolo", "francotheshooter"),
  nookBedroom: p("photo-1758060215425-303300b1c7e2", "Bedroom with a reading nook", "Clay Banks", "claybanks"),
  whiteKitchen: p("photo-1771372125074-5c7c4332095f", "Bright kitchen with marble backsplash and island", "GoodLifeConstruction", "goodlifeconstruction"),
  woodKitchen: p("photo-1771371854543-bb274762389e", "Kitchen with shaker cabinets and wood accents", "GoodLifeConstruction", "goodlifeconstruction"),
  whiteKitchen2: p("photo-1773579305267-8d75e0af5be4", "White kitchen with natural light", "Clay Banks", "claybanks"),
  brownKitchen: p("photo-1600489000022-c2086d79f9d4", "Kitchen with white and timber cabinetry", "Collov Home Design", "collovhome"),
  rusticKitchen: p("photo-1628797285815-453c1d0d21e3", "Kitchen with timber island and pendant light", "Sosey Interiors", "soseyinteriors"),
  sunnyLiving: p("photo-1786564026100-7ad7ae7654b2", "Sunlit living room with glass doors", "Curaits", "curaits"),
  airyLiving: p("photo-1502672260266-1c1ef2d93688", "Airy living room with plants", "Patrick Perkins", "patrickperkins"),
  livingSet: p("photo-1619989652700-9984844cb0ea", "Living room with brown and white furniture", "Eduardo Freire", "eduardofreire"),
  apartmentRoom: p("photo-1522708323590-d24dbb6b0267", "Open-plan apartment living space", "Deborah Cortelazzi", "deborah_cortelazzi"),
  diningRoom: p("photo-1625667782817-228e40c66aba", "Dining room with timber table and chairs", "David Ouma", "da13"),
  studioKitchen: p("photo-1702014862053-946a122b920d", "Studio apartment kitchen and dining corner", "Aquilion Property", "aquilionproperty"),
  studioRoom: p("photo-1702014859878-5d4743176d28", "Studio apartment with bed, desk and seating", "Aquilion Property", "aquilionproperty"),
  studioBed: p("photo-1702014857653-dcea938d51f0", "Studio sleeping area", "Aquilion Property", "aquilionproperty"),
  compactStudio: p("photo-1785232244548-5cfe6fb60418", "Compact studio with fitted storage", "Aleksandra Dementeva", "alexphotogram"),
  compactKitchen: p("photo-1770757587087-766db2874c21", "Compact kitchenette with microwave and sink", "Alexander Mass", "alexandermassph"),
  scandiBath: p("photo-1733426107854-ee00a25d72a7", "Bathroom with freestanding tub", "Murad Kerimli", "frankkip"),
  doubleVanity: p("photo-1696987007764-7f8b85dd3033", "Bathroom with double vanity", "Clay Banks", "claybanks"),
  glassShower: p("photo-1651951646668-46562cfb4518", "Bathroom with walk-in glass shower", "Mohammad Najjar", "arche7vn"),
  vanityBath: p("photo-1584622650111-993a426fbf0a", "Modern bathroom with shower and vanity", "Lotus Design N Print", "lotusdnp"),
  basinBath: p("photo-1631048499052-e6d9f305d2c0", "Bathroom basin and fittings", "Point3D Commercial Imaging", "3dottawa"),
  tubBath: p("photo-1620626011761-996317b8d101", "Bathroom with bathtub and natural light", "Steven Ungermann", "steveungermann"),
  oceanDoor: p("photo-1752836720470-5647462f707b", "Open doorway with a view to the ocean", "Hammilton Ojijo", "ojijohammilton"),
  coastTerrace: p("photo-1645971208076-96e003d3323d", "Stone terrace overlooking the Kenyan coastline", "Viola Naeku", "veenaeku"),
  carvedDoor: p("photo-1788959185378-e80e74dd71ff", "Carved Swahili-style door and wall lantern", "Jessica Pamp", "yessijes"),

  // Land
  plots: p("photo-1747854805840-9be7d5e360e6", "Aerial view of newly surveyed residential plots", "Alphonse Oudia", "hackingtosh"),
  grassland: p("photo-1554490826-3645c4942797", "Open grassland with hills on the horizon", "Carlos Torres", "elcarito"),

  // Commercial
  officeTower: p("photo-1665986128030-03b9561d0d2b", "Office building framed by mature trees", "Isaac Mugwe", "izakmugwe"),
  boardroom: p("photo-1497366811353-6870744d04b2", "Boardroom with floor-to-ceiling glazing", "Nastuh Abootalebi", "sunday_digital"),
  officeFloor: p("photo-1579487785973-74d2ca7abdd5", "Open-plan office floor", "Jose Losada", "joselosada"),
  officeHall: p("photo-1497366754035-f200968a6e72", "Office corridor with glass partitions", "Nastuh Abootalebi", "sunday_digital"),
  brightOffice: p("photo-1497215728101-856f4ea42174", "Bright office with plants and desks", "Alesia Kazantceva", "alesiaskaz"),
  officeLounge: p("photo-1783581040348-2bfff0b1559d", "Office breakout lounge", "Maverick Frame", "maverickframe"),
  coworkLounge: p("photo-1604328698692-f76ea9498e76", "Office lounge with plants and armchairs", "Copernico", "copernicowork"),
  warmOffice: p("photo-1768836180167-6d4a25c421b2", "Office suite with warm lighting", "Insung Yoon", "insungpandora"),
  curvedBuilding: p("photo-1707669662374-6739ec262937", "Curved commercial building facade", "thisGUYshoots", "block_08"),
  modernOffice: p("photo-1780417819796-c28f3951a39c", "Modern office building", "Roger Starnes Sr", "rstar50"),
  mallAtrium: p("photo-1533481405265-e9ce0c044abb", "Shopping mall atrium", "Michael Weidemann", "weidemann"),
  mallInterior: p("photo-1758448500717-2e4bcd79108b", "Upscale shopping mall concourse", "Aalo Lens", "aalolens"),
  mallLevels: p("photo-1691421123450-7f79538902ae", "Multi-level mall with escalators", "Krisna Azie", "krisnaazie"),
  retailStore: p("photo-1771033834141-023d630b3965", "Bright retail store with display tables", "Zooey Li", "zooeyli"),
  retailShelves: p("photo-1789098175597-e633516c3df8", "Retail shop with curved display shelving", "Cheung Yin", "cheungyin"),
  businessUnit: p("photo-1633959592096-9d9a339b99fa", "Single-storey business premises with roller doors", "WrS.tm.pl", "wrstmpl"),
  restaurant: p("photo-1667388969250-1c7220bf3f37", "Restaurant dining room with warm lighting", "Glenov Brankovic", "glenovbrankovic"),
  restaurant2: p("photo-1776763255189-3c8237aec808", "Restaurant interior with banquette seating", "Antonio Araujo", "antonioaaaraujo"),
  restaurant3: p("photo-1613274554329-70f997f5789f", "Bright café with woven pendant lights", "Chesley McCarty", "thetangledtomato"),
  warehouse: p("photo-1772305336606-989a457ffbae", "Empty warehouse with polished concrete floor", "Craftsman Concrete Floors", "craftsmanconcrete_official"),
  warehouse2: p("photo-1772300704502-410f0fbd43bb", "Warehouse interior with high-bay lighting", "Craftsman Concrete Floors", "craftsmanconcrete_official"),
  warehouseExterior: p("photo-1759310347467-578dfd846229", "Warehouse exterior with loading gates", "Mathias Reding", "matreding"),
  industrial: p("photo-1766793110924-98e05b48eadc", "Industrial building with large roller door", "Esphera ArqEng", "espheraarqeng"),
  factoryFloor: p("photo-1580674287256-40141f08e9a5", "Industrial hall with overhead crane", "Claudio Schwarz", "purzlbaum"),
  industrialFacade: p("photo-1769497165127-a6400eb3edf0", "Steel-clad industrial building", "Syahfira Puri", "syahfirapuri"),
  showroom: p("photo-1673970902992-92b6dab4f09b", "Empty white showroom ready for fit-out", "Vincenzo Martusciello", "vectorveen"),
  furnitureShowroom: p("photo-1687180498602-5a1046defaa4", "Furniture showroom floor", "Albero Furniture", "alberofurniture"),
  glassShowroom: p("photo-1508161304719-adff9e0b6fdb", "Glass-fronted showroom interior", "Yonghyun Lee", "thoutbox"),

  // Places
  nairobiSkyline: p("photo-1794390884071-a228d24889ca", "Panoramic view of Nairobi's central business district", "Jay Omari", "ohmri_111"),
  nairobiSkyline2: p("photo-1794390884172-0f5b0951af01", "Nairobi skyline above leafy suburbs", "Jay Omari", "ohmri_111"),
  westlands: p("photo-1669333490889-194e8f46a766", "Westlands, Nairobi", "Brian Marete", "marete"),
  nairobiPark: p("photo-1613457231357-a5db3bc5bd81", "Giraffe in Nairobi National Park with the city skyline behind", "Murad Swaleh", "muradswaleh"),
  mombasa: p("photo-1673902274292-36d5732dd3a4", "Aerial view of Mombasa town", "Victor Birai", "tekniq"),
  kisumu: p("photo-1690715408641-fd1d5b8931fe", "Sunset over Lake Victoria in Kisumu County", "Evans Dims", "evans_dimsphoto"),
  kilifi: p("photo-1586442993273-0a0d4164fc70", "Boats moored in Kilifi Creek", "Irewolede", "irewolede"),
  expressway: p("photo-1669127300649-940337f1487e", "Nairobi Expressway and city skyline", "Wambui", "soph_"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
