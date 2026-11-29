// Generated content for service and city pages. Edit freely.
export type Block = { h: string } | { p: string } | { ul: string[] };
export type Faq = { q: string; a: string };
export type Service = {
  slug: string; title: string; description: string; h1: string; lead: string;
  coverage: string; image: string; imageAlt: string; blocks: Block[]; faq: Faq[];
};
export type City = { slug: string; name: string; hoods: string; note: string; q: string; a: string };
export const services: Service[] = [
 {
  "slug": "auto-insurance-ontario",
  "title": "Auto Insurance Ontario | Compare Quotes",
  "description": "Compare Ontario car insurance quotes from multiple insurers. A licensed RIBO broker explains your coverage and finds options for your budget.",
  "h1": "Auto insurance in Ontario, compared for you",
  "lead": "One broker, several insurers. Tell us about your vehicle and driving history and we’ll compare options.",
  "coverage": "Auto Insurance",
  "image": "/assets/auto.jpg",
  "imageAlt": "Car driving along a road in Ontario",
  "blocks": [
   {
    "h": "What affects your Ontario auto rate"
   },
   {
    "p": "Insurers price on your driving record, years licensed, vehicle, where you live and park, how much you drive, and claims history. Insurers weigh these differently, so the same driver can get very different quotes. That’s why comparing matters."
   },
   {
    "h": "Coverage we help you understand"
   },
   {
    "ul": [
     "Mandatory coverage: third-party liability, accident benefits, direct compensation property damage, and uninsured automobile",
     "Optional: collision, comprehensive, and endorsements such as rental car or loss-of-use",
     "Deductible and limit choices that balance premium against risk"
    ]
   }
  ],
  "faq": [
   {
    "q": "How can I lower my car insurance premium in Ontario?",
    "a": "Ask about bundling home and auto, raising deductibles, winter tires and telematics discounts where offered, and shopping at renewal. Savings vary by insurer and driver."
   },
   {
    "q": "Do I need a broker to get quotes?",
    "a": "No, but a broker can compare several insurers in one conversation and explain coverage differences."
   }
  ]
 },
 {
  "slug": "high-risk-auto-insurance",
  "title": "High-Risk Auto Insurance Ontario",
  "description": "Tickets, at-fault claims or a lapse in coverage? A RIBO broker can shop specialty insurers for high-risk drivers in Ontario.",
  "h1": "High-risk auto insurance in Ontario",
  "lead": "Declined or quoted too much? Some insurers specialize in drivers with tickets, at-fault claims, or lapsed coverage.",
  "coverage": "High-Risk Auto Insurance",
  "image": "/assets/auto.jpg",
  "imageAlt": "Car driving along a road in Ontario",
  "blocks": [
   {
    "h": "Who this is for"
   },
   {
    "ul": [
     "Drivers with at-fault claims or multiple tickets",
     "Drivers whose coverage lapsed or who were cancelled or non-renewed",
     "Drivers with a licence suspension or DUI history"
    ]
   },
   {
    "p": "Premiums are usually higher, but rates differ a lot between insurers, and many drivers move back to standard market pricing as their record improves."
   }
  ],
  "faq": [
   {
    "q": "Will a ticket affect my rate?",
    "a": "It can. Impact depends on the offence and the insurer. Minor tickets matter less than at-fault claims or major convictions."
   },
   {
    "q": "How long does a claim affect my premium?",
    "a": "Insurers commonly look back several years, but the exact period varies by insurer."
   }
  ]
 },
 {
  "slug": "home-insurance-ontario",
  "title": "Home Insurance Ontario | Compare Quotes",
  "description": "Compare Ontario home insurance for houses and condos. Understand dwelling, contents, liability and water damage coverage with a RIBO broker.",
  "h1": "Home insurance in Ontario, explained and compared",
  "lead": "Coverage for your house or condo, and your belongings and liability, from insurers we compare for you.",
  "coverage": "Home Insurance",
  "image": "/assets/home-card.jpg",
  "imageAlt": "Front of a house in an Ontario neighbourhood",
  "blocks": [
   {
    "h": "What a home policy usually covers"
   },
   {
    "ul": [
     "Dwelling (the building) and other structures",
     "Personal belongings, with replacement cost options",
     "Personal liability and additional living expenses",
     "Water damage endorsements such as sewer backup and overland water, which are often optional"
    ]
   },
   {
    "p": "Water coverage is the one we most often see people miss, so ask about it."
   }
  ],
  "faq": [
   {
    "q": "Is sewer backup covered automatically?",
    "a": "Often not. It is usually an optional endorsement, so confirm it on your policy."
   },
   {
    "q": "Do condo owners need home insurance?",
    "a": "Most condo owners need their own policy for contents, liability, improvements and assessments. Your corporation insures the common elements."
   }
  ]
 },
 {
  "slug": "tenant-insurance-ontario",
  "title": "Tenant Insurance Ontario | Renters Quotes",
  "description": "Renting in Ontario? Compare tenant insurance for your belongings, liability and extra living costs.",
  "h1": "Tenant insurance in Ontario",
  "lead": "Your landlord’s policy doesn’t cover your belongings. Get covered, often for a modest monthly premium.",
  "coverage": "Tenant Insurance",
  "image": "/assets/home-card.jpg",
  "imageAlt": "Front of a house in an Ontario neighbourhood",
  "blocks": [
   {
    "h": "What tenant insurance covers"
   },
   {
    "ul": [
     "Your belongings after fire, theft or water damage",
     "Liability if you accidentally injure someone or damage the building",
     "Extra living costs if you can’t live in your unit after a covered loss"
    ]
   }
  ],
  "faq": [
   {
    "q": "Does my landlord’s insurance cover my stuff?",
    "a": "Generally no. The landlord’s policy covers the building, not your belongings or your liability."
   },
   {
    "q": "Can I bundle tenant and auto?",
    "a": "Many insurers offer multi-policy discounts. We’ll check."
   }
  ]
 },
 {
  "slug": "commercial-insurance-ontario",
  "title": "Commercial Insurance Ontario | Business Quotes",
  "description": "Business insurance in Ontario: property, liability, commercial auto and more. A RIBO broker helps you compare coverage.",
  "h1": "Business insurance in Ontario",
  "lead": "Property, liability, commercial vehicles and more for Ontario businesses.",
  "coverage": "Commercial Insurance",
  "image": "/assets/business-card.jpg",
  "imageAlt": "Small business storefront and commercial vehicle",
  "blocks": [
   {
    "h": "Coverage we help with"
   },
   {
    "ul": [
     "Commercial general liability",
     "Commercial property and business interruption",
     "Commercial auto and fleet",
     "Professional liability (errors and omissions) and cyber, depending on your trade"
    ]
   }
  ],
  "faq": [
   {
    "q": "What does a small business need at minimum?",
    "a": "It depends on your trade, contracts and lease. General liability and property are common starting points. Tell us what you do and we’ll recommend coverage to ask about."
   },
   {
    "q": "Is commercial auto different from personal auto?",
    "a": "Yes. If a vehicle is used for business, a personal policy may not respond. Always disclose business use."
   }
  ]
 }
];
export const cities: City[] = [
 {
  "slug": "toronto",
  "name": "Toronto",
  "hoods": "downtown, the Annex, Leslieville, Liberty Village and the Beaches",
  "note": "Toronto mixes condos, semis and older detached homes, and each is insured differently. Older houses may have knob-and-tube wiring, galvanized plumbing or an old oil tank, which some insurers restrict, so we match you with insurers comfortable with your home. For cars, where you park (garage, driveway or street) and how much you commute can change your quote.",
  "q": "If I live in a Toronto condo, what insurance do I need?",
  "a": "Usually your own condo unit policy for your belongings, improvements, liability and assessment coverage. The condo corporation insures the common elements. Ask us what your corporation’s declarations require."
 },
 {
  "slug": "scarborough",
  "name": "Scarborough",
  "hoods": "Agincourt, Malvern, Guildwood, West Hill and Scarborough Village",
  "note": "Scarborough has many detached homes, townhouses and homes with basement apartments. If you rent out a basement or secondary suite, tell your insurer, because an undisclosed rental can put a claim at risk. Many households here have several drivers and vehicles, so we compare multi-vehicle options.",
  "q": "I rent out my basement in Scarborough. Do I have to tell my insurer?",
  "a": "Yes. Rental use changes the risk, and it should be disclosed at quote and renewal. Some insurers require extra conditions, and we can find ones that accept it."
 },
 {
  "slug": "north-york",
  "name": "North York",
  "hoods": "Willowdale, Don Mills, Bayview Village, Downsview and the Yonge corridor",
  "note": "North York has many condo towers along the Yonge corridor and older bungalows and detached homes in the neighbourhoods around it. Condo owners need a unit policy, and bungalow owners should ask about replacement cost and water damage options. Commuters who drive to work every day may be rated differently from those who take transit.",
  "q": "Do North York condo owners need their own policy?",
  "a": "Almost always. Your corporation covers the building’s common elements, while a unit policy covers your belongings, upgrades and liability."
 },
 {
  "slug": "etobicoke",
  "name": "Etobicoke",
  "hoods": "Mimico, Islington, Humber Bay, Kingsway and Rexdale",
  "note": "Etobicoke has lakeshore condos, established homes in the Kingsway and Islington, and homes close to the Humber and Mimico Creek. If you’re near a creek, river or the lake, ask specifically about overland water and sewer backup coverage, because they are often optional endorsements.",
  "q": "Is overland water covered on an Etobicoke home policy?",
  "a": "Not always. It is usually an optional endorsement, and availability depends on the insurer and the property. Ask before you buy."
 },
 {
  "slug": "mississauga",
  "name": "Mississauga",
  "hoods": "Port Credit, Streetsville, Erin Mills, Meadowvale and the City Centre",
  "note": "Mississauga has high-rise condos near the City Centre, family homes in Erin Mills and Meadowvale, and many commuters on the 401, 403 and QEW. Your annual kilometres and commute distance matter on an auto policy, so report them accurately. Condo owners should confirm unit coverage with the corporation’s rules.",
  "q": "How does my commute affect car insurance in Mississauga?",
  "a": "Insurers ask about annual driving distance and whether you drive to work. A shorter commute or work-from-home days can lower your rating, but always report it accurately."
 },
 {
  "slug": "brampton",
  "name": "Brampton",
  "hoods": "Bramalea, Heart Lake, Castlemore, Mount Pleasant and Springdale",
  "note": "Brampton has many multi-driver and multi-vehicle households, so how drivers are listed and rated matters. New drivers in the family are usually the biggest cost factor. We compare insurers on how they treat multiple drivers, and we can also look at specialty insurers if your record includes tickets or claims.",
  "q": "How do I add a new driver to my family policy in Brampton?",
  "a": "Tell your insurer as soon as the licence is issued. We compare how different insurers rate new and young drivers, since the difference can be large."
 },
 {
  "slug": "vaughan",
  "name": "Vaughan",
  "hoods": "Woodbridge, Maple, Thornhill, Kleinburg and Concord",
  "note": "Vaughan has many newer, larger homes, so the cost to rebuild can be high. Make sure your dwelling limit reflects current rebuilding costs and ask about replacement cost for contents. Some homes also have finished basements, pools or home offices that need to be declared.",
  "q": "How much dwelling coverage should I have on a Vaughan home?",
  "a": "Base it on the cost to rebuild, not market value. Construction costs and finishes vary, so we help you choose a limit and confirm replacement cost coverage."
 },
 {
  "slug": "markham",
  "name": "Markham",
  "hoods": "Unionville, Cornell, Milliken, Angus Glen and Markham Village",
  "note": "Markham ranges from newer subdivisions to heritage homes in Unionville and Markham Village. Older and heritage homes can have different wiring, heating and roofing, which affects which insurers will quote them. Newer homes are usually simpler to place but may have higher rebuild costs.",
  "q": "Does a heritage home in Markham cost more to insure?",
  "a": "It can. Older materials and systems affect eligibility and price, and rebuilding costs may be higher. We find insurers who are comfortable with older homes."
 },
 {
  "slug": "richmond-hill",
  "name": "Richmond Hill",
  "hoods": "Oak Ridges, Bayview Hill, Mill Pond, Jefferson and Langstaff",
  "note": "Richmond Hill includes ravine and conservation-adjacent lots, particularly around Oak Ridges. Ask about water damage, fallen-tree and overland water coverage if your lot backs onto a ravine. Many households also commute to Toronto by car or GO and YRT, which can affect auto rating.",
  "q": "Do I need special coverage if my Richmond Hill home backs onto a ravine?",
  "a": "Not special coverage, but ask about overland water, sewer backup and tree-related damage, since these may be limited or optional."
 },
 {
  "slug": "oakville",
  "name": "Oakville",
  "hoods": "Bronte, Old Oakville, Glen Abbey, Joshua Creek and Uptown Core",
  "note": "Oakville has many higher-value homes, so standard limits and sub-limits may not be enough. Jewellery, art, wine and other valuables often need separate scheduling, and rebuild costs for custom homes can be high. We look at insurers who specialize in higher-value homes.",
  "q": "Do high-value homes in Oakville need special insurance?",
  "a": "Often they benefit from higher limits, scheduled valuables and replacement cost coverage. We compare insurers that handle high-value homes."
 },
 {
  "slug": "burlington",
  "name": "Burlington",
  "hoods": "Aldershot, Appleby, Tyandaga, Alton Village and the lakeshore",
  "note": "Burlington has lakefront and Escarpment-area properties alongside suburban neighbourhoods. Properties near the lake or the Escarpment may face different water, wind and storm considerations, so confirm what your policy covers. Many households here commute to Toronto, Hamilton or Oakville.",
  "q": "Does home insurance cover storm and wind damage in Burlington?",
  "a": "Standard policies generally cover wind damage, while flooding and overland water are often separate. Confirm your options before a loss."
 },
 {
  "slug": "milton",
  "name": "Milton",
  "hoods": "Old Milton, Beaty, Harrison, Willmott and Scott",
  "note": "Milton is growing quickly, with many newer homes and young families. Newer homes can qualify for good pricing, while a growing family may add drivers or vehicles. Many residents commute on Highway 401 or the Milton GO line.",
  "q": "I just bought a new home in Milton. What should I ask my insurer?",
  "a": "Confirm the dwelling limit, replacement cost on belongings, water coverage and whether any finished or unfinished basement space is covered."
 },
 {
  "slug": "pickering",
  "name": "Pickering",
  "hoods": "Liverpool, Bay Ridges, Dunbarton, Brock Ridge and Seaton",
  "note": "Pickering has waterfront neighbourhoods near Frenchman’s Bay and newer growth in Seaton. Many residents commute west on the 401 or by GO train, so commute distance and parking arrangements matter for auto insurance. Newer homes typically place easily with most insurers.",
  "q": "Does a long GO or highway commute change my car insurance in Pickering?",
  "a": "It can. Insurers ask about driving distance and use. If you drive to the station and take the train, that is rated differently from driving to work."
 },
 {
  "slug": "ajax",
  "name": "Ajax",
  "hoods": "Pickering Village, Westney Heights, Riverside, Harwood and the waterfront",
  "note": "Ajax has a mix of established family homes, newer subdivisions and waterfront areas. Many households have more than one driver, so we compare multi-vehicle and multi-policy options. Ask about bundling home and auto to see whether the discounts apply.",
  "q": "Can I get a discount by bundling home and auto in Ajax?",
  "a": "Many insurers offer multi-policy discounts, though the amount varies. We compare bundled and separate pricing."
 },
 {
  "slug": "whitby",
  "name": "Whitby",
  "hoods": "Brooklin, Port Whitby, Williamsburg, Pringle Creek and Downtown Whitby",
  "note": "Whitby combines newer family subdivisions with small-town Brooklin and the Port Whitby waterfront. Rural-edge properties, wells or septic systems, and outbuildings need to be declared and may change which insurers quote you. We help you ask the right questions up front.",
  "q": "I live on a rural-edge property near Brooklin. Does that affect my home insurance?",
  "a": "It can. Wells, septic systems, wood stoves and outbuildings are common underwriting questions. Declare them so claims aren’t disputed."
 },
 {
  "slug": "oshawa",
  "name": "Oshawa",
  "hoods": "Downtown Oshawa, Taunton, Samac, Windfields and the Ontario Tech and Durham College area",
  "note": "Oshawa has many students and first-time renters near Ontario Tech and Durham College, along with first-time homebuyers and families. Students and renters should look at tenant insurance, and young drivers should ask how insurers treat new-driver rates and driver training discounts.",
  "q": "Do students renting in Oshawa need tenant insurance?",
  "a": "Many landlords require it, and your belongings and liability usually aren’t covered by the landlord’s policy. Some students may also be covered under a parent’s policy. Ask us to check."
 }
];
