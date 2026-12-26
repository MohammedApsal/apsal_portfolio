import type { PortfolioProject } from "./projects";

export const websites = [
  {
    id: "nskill-india",
    title: "NSkill India",
    category: "Technical training",
    summary:
      "A course finder for Chennai learners who want to compare practical training programmes and talk to a counsellor.",
    website: "https://nskillindia.in/",
    image: "/websites/nskill.webp",
    alt: "NSkill India placement page with a link to register for jobs",
    problem:
      "A working learner might have time for a morning batch in Kovur, but not an evening class across town. The timetable matters as much as the syllabus.",
    contribution:
      "I worked with Ragul Sankar on the training website. We organised the courses around duration, location and batch times, with separate paths for individual learners and employers.",
    tools: ["Course directory", "Training calendar", "WhatsApp"],
    steps: [
      "Browse practical courses such as PCB board servicing.",
      "Compare the duration, location and time of each batch.",
      "Check the calendar or contact a counsellor about joining.",
    ],
    testing:
      "Open the course directory and look for a batch that fits your schedule. The site also includes corporate training, placement information and a login for learners.",
    outcome:
      "Visitors can narrow down the courses that fit their day before they contact the institute.",
    status: "Live website · Technical training",
  },
  {
    id: "dkn-infra",
    title: "DKN Infra",
    category: "Engineering",
    summary:
      "A services website for businesses looking for help with water treatment, waste management and renewable energy.",
    website: "https://www.dkninfra.com/",
    image: "/websites/dkn.webp",
    alt: "DKN Infra renewable energy services on a laptop",
    problem:
      "A factory looking for wastewater treatment has different questions from a team planning a solar installation. Both arrive on the same homepage.",
    contribution:
      "I worked with Ragul Sankar to organise DKN’s engineering services into distinct paths. We paired each overview with a detailed page and a direct route to the team.",
    tools: ["Service directory", "Technical pages", "Contact forms"],
    steps: [
      "Choose water treatment, solid waste, technology, energy or carbon monitoring.",
      "Read the relevant service description.",
      "Contact DKN about the site and its requirements.",
    ],
    testing:
      "Start with renewable energy, then switch to water treatment from the services menu. Each area has its own explanation.",
    outcome:
      "A project manager can check whether DKN handles a particular engineering problem before starting a conversation.",
    status: "Live website · Engineering",
  },
  {
    id: "silicon-vista",
    title: "Silicon Vista",
    category: "Semiconductor education",
    summary:
      "A VLSI training website where students and working engineers can explore courses, internships and mentoring.",
    website: "https://siliconvista.in/",
    image: "/websites/silicon.webp",
    alt: "Silicon Vista’s VLSI training website on a laptop",
    problem:
      "Students choosing a chip design course need to know which tools they will use, what they will build and how an internship fits into the programme.",
    contribution:
      "I helped build Silicon Vista with Ragul Sankar. We brought the design verification curriculum, hands-on projects and internship information together with brochure and enquiry options.",
    tools: ["Course pages", "Brochure download", "WhatsApp"],
    steps: [
      "Explore the design verification programme.",
      "Review the tools, live projects and mentorship available.",
      "Download the brochure or ask the team a question by phone or WhatsApp.",
    ],
    testing:
      "Explore the course information for a new graduate, then review the internship and placement preparation options.",
    outcome:
      "A prospective learner can take the syllabus away to compare courses or contact the institute directly.",
    status: "Live website · VLSI training",
  },
  {
    id: "sm-enterprises",
    title: "SM Enterprises",
    category: "E-commerce",
    summary:
      "An online store where shoppers can filter lanterns, electric bells and other products by price, size and dimensions.",
    website: "https://smenterprisesonline.in/",
    image: "/websites/smenterprises.webp",
    alt: "SM Enterprises online store showing product collections",
    problem:
      "Two lanterns can look similar in a photo but come in very different sizes. Shoppers need a way to find the right dimensions before ordering.",
    contribution:
      "I collaborated with Ragul Sankar on the storefront. We connected product collections to filters for price, size and measurements, with a wishlist, cart and order history.",
    tools: ["Product filters", "Shopping cart", "Customer accounts"],
    steps: [
      "Browse a collection or open the full catalogue.",
      "Narrow the selection by price, size or measurements in feet and inches.",
      "Save a product to a wishlist or add it to the cart.",
    ],
    testing:
      "Try selecting lanterns and filtering by size. Returning customers can also sign in to see previous orders.",
    outcome: "Shoppers can compare variations in one place and come back to the items they saved.",
    status: "Live store · E-commerce",
  },
] satisfies PortfolioProject[];
