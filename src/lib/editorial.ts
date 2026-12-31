// Scenario, treatment, and reason stay together so exceptions remain visible.
export const articles: Record<
  number,
  {
    heading: string;
    lead: string;
    rows: string[][];
    example: string;
    distance: number[];
    checks: string[];
    faq: string[][];
  }
> = {
  1: {
    heading: "Choose the purpose before the rate",
    lead: "Imagine using one car for consulting, family appointments and weekend volunteering. Sort each leg by why you drove it. A single odometer total cannot tell you which rate applies or whether the trip qualifies.",
    rows: [
      [
        "Office to customer site",
        "Business candidate. Record the project and who requested the visit.",
      ],
      [
        "Travel to qualifying treatment",
        "Medical candidate. Separate any personal shopping on the return route.",
      ],
      [
        "Moving household goods",
        "Check eligibility first. An ordinary job relocation does not automatically qualify for the moving rate.",
      ],
      [
        "Meal delivery for a qualified charity",
        "Use the charitable category for eligible unreimbursed service miles.",
      ],
      [
        "Daily drive to a regular office",
        "Exclude ordinary commuting even when you carry work equipment.",
      ],
      [
        "Combined client and grocery run",
        "Separate the extra grocery miles from the direct business route.",
      ],
    ],
    example:
      "A consultant visits three regional accounts. Only the customer visits enter this comparison. In 2027 a separate 40-mile qualifying medical trip would add $9.00 to the medical ledger, while 40 volunteer miles would produce $5.60 in the charity ledger.",
    distance: [320, 240, 400],
    checks: [
      "Check the date on December invoices against the actual site visit. A January payment does not move a December drive into the next rate period.",
      "Keep medical and charitable subtotals separate from business income records. Combining categories can obscure different eligibility rules.",
      "Remove a company rate override before comparing the log with published rates. Check one known trip in each category.",
    ],
    faq: [
      [
        "Which period covers New Year’s Day?",
        "Choose 2027 for travel on January 1, even if you booked the appointment in December.",
      ],
      [
        "Can I apply the business rate to volunteer work?",
        "A professional skill does not turn charitable service into a business trip. Review the organization and purpose separately.",
      ],
      [
        "How do I compare two years?",
        "Hold the category and miles constant, change the period and record both results.",
      ],
      [
        "Does the estimate equal tax savings?",
        "No. Eligibility, filing circumstances and tax rates determine the eventual effect.",
      ],
    ],
  },
  2: {
    heading: "Sort the log at midnight on June 30",
    lead: "Start with dated trips rather than a year-end mileage total. Filter for business travel, sort oldest first and inspect the records immediately before and after July 1. A six-month average can misstate the result for seasonal work.",
    rows: [
      [
        "June 30 site inspection",
        "Include eligible travel in the first half even if the report went out in July.",
      ],
      [
        "July 1 return visit",
        "Use the second half for this separate business journey.",
      ],
      [
        "Overnight delivery across the cutoff",
        "Document the distance on each date using a time-stamped stop or route history.",
      ],
      [
        "June client invoice paid in August",
        "Use the drive date. Exclude payment dates from the mileage calculation.",
      ],
      [
        "July holiday road trip",
        "Remove private miles before entering the second subtotal.",
      ],
      [
        "Regular commute during a busy season",
        "Longer shifts do not convert ordinary commuting into business mileage.",
      ],
    ],
    example:
      "A seasonal installer worked more routes after the July change. Pricing all 4,000 miles at the first rate would give $2,900.00. Compare that with the dated calculation below to see the effect of the heavier autumn schedule.",
    distance: [1000, 3000, 4000],
    checks: [
      "Do not divide annual miles in half without supporting dates. Pull dispatch records or service tickets when a monthly report spans the cutoff.",
      "Check overlapping quarterly exports for duplicate June and July entries. Compare trip IDs before deleting similar routes.",
      "Keep a June 30 reading when available. It helps reconcile the two periods but does not identify the business purpose of any drive.",
    ],
    faq: [
      [
        "Which box takes June 30?",
        "Include the entire June 30 business distance in Jan–Jun.",
      ],
      [
        "What if I started in September?",
        "Leave the first box at zero and enter only eligible September through December miles.",
      ],
      [
        "Can I use these boxes for medical travel?",
        "These fields use business rates. Select Medical / Moving in the category calculator for each half.",
      ],
      [
        "How do I check a split manually?",
        "Multiply the second-half miles by $0.035 and add that difference to the full-year total priced at $0.725.",
      ],
    ],
  },
  3: {
    heading: "Separate company policy from trip eligibility",
    lead: "Start with the written travel policy. Identify the normal workplace, the approved starting point and any required subtraction for commuting. Then compare the amount the company will pay with the standard mileage benchmark on the same distance.",
    rows: [
      [
        "Office to customer appointment",
        "Submit the approved business distance with the account reference.",
      ],
      [
        "Home to permanent office",
        "Ordinary commuting generally stays outside the business claim.",
      ],
      [
        "Personal stop between clients",
        "Remove the extra distance before requesting approval.",
      ],
      [
        "Two employees sharing a car",
        "Identify who supplied the vehicle. Avoid two mileage claims for one journey.",
      ],
      [
        "Company vehicle with fuel paid",
        "Check fleet policy before submitting a personal vehicle allowance.",
      ],
      [
        "Toll on an approved route",
        "Record the receipt separately. A toll is a dollar expense, not extra mileage.",
      ],
    ],
    example:
      "A field technician receives $0.60 per approved mile. For 800 approved miles in 2026 the company pays $480.00. Compare that payment with the benchmark below. A difference alone establishes neither a payroll error nor an employee deduction.",
    distance: [300, 500, 800],
    checks: [
      "Keep the approval email alongside the report when the manager changes the permitted route. Record the effective date of policy changes.",
      "Reconcile each payment to a claim ID. A cash advance and its settlement can appear as two separate payments.",
      "Replace the 52-week projection with actual active weeks for seasonal staff. Exclude paid leave and weeks without travel.",
    ],
    faq: [
      [
        "Is the IRS rate a required company rate?",
        "This tool provides a benchmark. Confirm applicable reimbursement requirements and the employer’s policy with payroll.",
      ],
      [
        "Why is monthly mileage higher than four weeks?",
        "The projection divides 52 weeks by twelve months. A four-week estimate covers only 48 weeks annually.",
      ],
      [
        "How do I enter sixty cents?",
        "Enter 0.60 in the company field. Check that 100 miles produces $60.",
      ],
      [
        "What if my employer changes rates?",
        "Calculate each policy period separately using approved miles, then add the payments.",
      ],
    ],
  },
  4: {
    heading: "Set up a paper log you can reconcile",
    lead: "Use one sheet per vehicle and number the pages before putting them in the glovebox. Choose 15 rows for longer notes, 25 for a mixed schedule or 40 for frequent short stops. Landscape gives routes more writing space.",
    rows: [
      [
        "Supplier to job site",
        "Enter both places and the job number. Include the business leg once.",
      ],
      [
        "Return from a different location",
        "Use a new line with actual readings instead of doubling the outward distance.",
      ],
      [
        "Home to regular workplace",
        "Mark the line as commuting and leave it out of eligible totals.",
      ],
      [
        "Private stop during a route",
        "Record the break so the gap between business readings makes sense.",
      ],
      [
        "Trip for a qualified nonprofit",
        "Use a separate charity code and enter the service performed.",
      ],
      [
        "Switch to a second vehicle",
        "Start a new sheet. Never subtract readings taken from different cars.",
      ],
    ],
    example:
      "A repair crew totals the eligible lines on its June and July sheets. The technician copies the page numbers into the digital summary and checks the next January sheet separately. The example uses only business lines, excluding the driver’s commute.",
    distance: [180, 220, 360],
    checks: [
      "A blank purpose column is difficult to repair months later. Write the work order beside the route while parked at the destination.",
      "Keep corrected figures legible. Cross out the original once, initial the change and note the supporting receipt.",
      "Photograph both sides of completed pages before moving them out of the vehicle. File images by year, vehicle and page number.",
    ],
    faq: [
      [
        "How do I get blank rows in a PDF?",
        "Select the row count, choose Print / Save PDF and inspect the Letter preview before saving.",
      ],
      [
        "What if a route needs two lines?",
        "Repeat the trip reference and place the mileage on just one line.",
      ],
      [
        "Can I start midyear?",
        "Label the first actual reading with its date. Keep earlier evidence separate instead of inventing a January figure.",
      ],
      [
        "How do I transfer paper totals?",
        "Enter dated trips in the main log and compare each page subtotal before archiving the original.",
      ],
    ],
  },
  5: {
    heading: "Which rideshare miles count?",
    lead: "Consider a shift that starts near the airport, includes two fares and ends with a grocery stop. The passenger receipts cover only part of the driving. Use dispatch times and odometer readings to explain the gaps.",
    rows: [
      [
        "Waiting with the app on",
        "Parked time adds no miles. For cruising, document the business reason and location.",
      ],
      [
        "Driving to an accepted pickup",
        "Potential business miles. Match the request time and pickup point to the trip ID.",
      ],
      [
        "Deadhead miles between fares",
        "Record the direct route to the next pickup. Explain any repositioning without an accepted ride.",
      ],
      [
        "Home to the first service zone",
        "Flag for commuting review. Switching the app on at home alone does not establish business use.",
      ],
      [
        "Car wash or maintenance stop",
        "Document why the visit was necessary and any mixed use. Review eligibility separately.",
      ],
      [
        "Personal groceries after signing off",
        "Exclude the private drive, even when a surge alert appears along the way.",
      ],
    ],
    example:
      "An Uber and Lyft driver compares dispatch histories with the odometer. In June, 180 passenger miles plus 60 documented pickup miles give 240 business miles. In August, 260 passenger miles and 60 pickup miles give 320. A later January shift series contributes 150 miles.",
    distance: [240, 320, 150],
    checks: [
      "Avoid adding platform totals to a full-shift log. Mark the segments already included in each statement before entering missing pickup miles.",
      "When both apps are live, use one continuous vehicle record. Tag the accepted fare so overlapping availability never doubles the distance.",
      "Capture the reading before a personal break and again when work resumes. A gap between fares can contain both private and business driving.",
    ],
    faq: [
      [
        "What if a rider cancels?",
        "Keep the request, cancellation time and distance actually driven. Review the documented pickup attempt separately from any personal travel afterward.",
      ],
      [
        "Can I count airport queue time?",
        "Waiting in a stationary car produces zero mileage. Track actual movement and keep the queue record.",
      ],
      [
        "Do I need passenger names?",
        "Use a trip ID and general pickup and drop-off locations. Avoid storing identifying passenger details.",
      ],
      [
        "Why is my log higher than paid miles?",
        "Check pickup and repositioning legs against the platform’s definition of online miles before treating the difference as eligible.",
      ],
    ],
  },
  6: {
    heading: "Trace the route through a delivery batch",
    lead: "A stacked order can include two restaurants, three customers and one shared stretch of road. Use the actual sequence of stops as your record. The app’s suggested distances for individual orders may overlap.",
    rows: [
      [
        "Accepted order to restaurant",
        "Record the approach from your current work location with the order reference.",
      ],
      [
        "Restaurant to customer",
        "Include the documented delivery route and any required building access detour.",
      ],
      [
        "Two orders in one vehicle",
        "Count shared streets once. Allocate only the additional miles to the second order.",
      ],
      [
        "Returning a rejected grocery order",
        "Keep the support instruction and the return distance to the store.",
      ],
      [
        "Lunch away from the delivery area",
        "Exclude the private diversion even if you keep receiving offers.",
      ],
      [
        "Home to a regular staging area",
        "Review commuting rules before counting the first drive of the day.",
      ],
    ],
    example:
      "A courier records 140 miles on single orders and another 60 on shared routes in spring. Summer records show 300 miles after removing 25 duplicated batch miles. The January comparison uses a separate set of grocery deliveries.",
    distance: [200, 300, 260],
    checks: [
      "Do not add DoorDash estimates to a GPS trace covering the same hours. Match the first pickup and last handoff for each batch.",
      "Record failed deliveries before the app removes the order. Keep the return authorization and a redacted time stamp.",
      "Separate your own grocery shopping from a customer shop. Note any extra driving to a second store for personal items.",
    ],
    faq: [
      [
        "Does shopping time count?",
        "Walking store aisles adds no vehicle miles. Use readings when parking and leaving.",
      ],
      [
        "How do I log a stacked order?",
        "Use one batch reference and list stops in sequence. Split lines when the purpose changes.",
      ],
      [
        "What about a closed restaurant?",
        "Save the accepted assignment and closure message to explain the trip without a completed delivery.",
      ],
      [
        "Can I keep customer addresses private?",
        "Use store identifiers, general locations and order references linked to secure supporting records.",
      ],
    ],
  },
  7: {
    heading: "Map each showing to a listing",
    lead: "Build the day around appointments rather than the number of properties sold. A buyer tour may involve several listings and a return to the brokerage. Record each leg with a listing reference and a specific activity.",
    rows: [
      [
        "Brokerage to a scheduled showing",
        "Record the listing ID and appointment time as evidence of the business visit.",
      ],
      [
        "Between two open houses",
        "Use the direct distance between properties instead of separate round trips.",
      ],
      [
        "Collecting signs from a printer",
        "Keep the marketing order and identify the listing receiving the signs.",
      ],
      [
        "Home to the regular brokerage",
        "Exclude ordinary commuting even when carrying keys or flyers.",
      ],
      [
        "Viewing a home for yourself",
        "Separate personal property searches from client work.",
      ],
      [
        "Inspection followed by school pickup",
        "End the work leg at the inspection. Exclude the private extension.",
      ],
    ],
    example:
      "An agent totals eight spring tours of 25 business miles each. Twelve fall inspections contribute 15 miles apiece. In January the agent drives four 35-mile relocation tours, with the family’s personal stops already removed.",
    distance: [200, 180, 140],
    checks: [
      "A calendar invitation proves a planned visit. Mark cancellations and attach a lockbox entry or inspection confirmation for completed appointments.",
      "Use a consistent code for returning to the same property. Photography, inspection and final walkthrough are distinct purposes.",
      "Separate rental management from brokerage work in the purpose field so the year-end export can be grouped correctly.",
    ],
    faq: [
      [
        "What if the buyer never closes?",
        "Keep evidence of the business appointment. A completed sale is a different event from the trip.",
      ],
      [
        "Can I combine a five-home tour?",
        "Keep the stop sequence and total actual distance. Add separate entries for private breaks.",
      ],
      [
        "How should I label a vacant listing?",
        "Use its listing number and the activity, such as checking repairs before photography.",
      ],
      [
        "What if another agent drives?",
        "Do not enter their vehicle distance as your own. Track any shared expense separately.",
      ],
    ],
  },
  8: {
    heading: "Connect travel to the work you invoice",
    lead: "A contractor may spend mornings at a regular studio and afternoons on client sites. Decide which location each leg connects before assigning it to a project. A client payment or a 1099 form alone cannot describe the route.",
    rows: [
      [
        "Design studio to client office",
        "Record the presentation and project code for this business leg.",
      ],
      [
        "Client site to equipment rental",
        "Link the pickup receipt to the assignment that required the equipment.",
      ],
      [
        "Home to a regular coworking desk",
        "Treat ordinary commuting separately from travel between business locations.",
      ],
      [
        "Qualifying home office to a customer",
        "Review principal-place-of-business requirements before including the journey.",
      ],
      [
        "Personal visit after a shoot",
        "Exclude the extra distance to meet friends.",
      ],
      [
        "Shared errand for two contracts",
        "Allocate the documented route once across the relevant projects.",
      ],
    ],
    example:
      "A photographer travels 12 miles each way between a studio and five spring shoots. Seven later assignments require 40 business miles each. A January contract adds three 60-mile routes. All distances exclude the photographer’s usual commute.",
    distance: [120, 280, 180],
    checks: [
      "Keep invoice dates separate from shoot dates. A deposit received in December may pay for work performed the following January.",
      "Use distinct codes for separate trades. Combining design and delivery mileage can make a Schedule C review difficult.",
      "Tag mileage billed back to clients and retain the contract. Ask your preparer how the payment and related expenses should appear.",
    ],
    faq: [
      [
        "Do I need an invoice for every trip?",
        "Keep the business purpose and supporting appointment or supply receipt even for work that was never billed.",
      ],
      [
        "Is a kitchen table a home office?",
        "Review regular and exclusive use and other qualifying conditions before relying on home-office treatment.",
      ],
      [
        "Can I count a prospect meeting?",
        "Document the proposal and meeting location so the business connection can be evaluated.",
      ],
      [
        "How do I sort by client?",
        "Start each purpose with a project code and filter the exported CSV by that prefix.",
      ],
    ],
  },
  9: {
    heading: "Separate the vehicle, driver and payment",
    lead: "When an owner and two employees share delivery duties, three expense reports may describe one vehicle. Start with the vehicle record, match the driver to each shift and identify who actually paid the operating costs.",
    rows: [
      [
        "Store to warehouse transfer",
        "Keep the inventory ticket and identify the vehicle moving the stock.",
      ],
      [
        "Employee’s own car on a bank run",
        "Review for reimbursement with the deposit reference and authorized route.",
      ],
      [
        "Owner driving a company van",
        "Record fleet use separately from personal vehicle reimbursement.",
      ],
      [
        "Two staff members on one trip",
        "Only one vehicle traveled. Avoid duplicate distance claims from passengers.",
      ],
      [
        "Personal weekend use of a fleet car",
        "Separate private miles and flag the benefit for payroll review.",
      ],
      [
        "Home to the regular shop",
        "Exclude ordinary commuting from business route totals.",
      ],
    ],
    example:
      "A bakery owner uses a personal car for wholesale deliveries. Twenty spring routes average 16 miles and thirty autumn routes average 20 miles. In January the owner completes ten 24-mile routes. The company van has its own ledger.",
    distance: [320, 600, 240],
    checks: [
      "Assign a stable vehicle ID. Two identical vans may have different opening readings and different dates of purchase.",
      "Match an approved expense report to its payment before posting costs. Avoid entering both an allowance and the same mileage as separate expenses.",
      "Record a handoff reading when drivers change. Unexplained gaps can conceal fuel stops, errands or missing delivery runs.",
    ],
    faq: [
      [
        "Should each driver keep a separate log?",
        "Keep individual shift details and reconcile them to one vehicle total.",
      ],
      [
        "How do I handle a replacement van?",
        "Close the old record at disposal and start the replacement at its acquisition reading.",
      ],
      [
        "Can a fleet use standard mileage?",
        "Check Publication 463 restrictions, including the rule for five or more vehicles used simultaneously.",
      ],
      [
        "Who reviews personal use?",
        "Give payroll the driver, dates, mileage and vehicle details for review before year end.",
      ],
    ],
  },
  10: {
    heading: "Identify travel primarily for medical care",
    lead: "Start with the appointment record and identify the patient, the reason transportation was necessary and any reimbursement. Keep the travel worksheet separate from business records. Publication 502 explains medical transportation and the circumstances in which another person’s travel may qualify.",
    rows: [
      [
        "Drive to a scheduled treatment",
        "Potential medical travel when the trip is primarily for necessary care.",
      ],
      [
        "Parent taking a child to treatment",
        "Record the child’s appointment reference and the actual vehicle distance once.",
      ],
      [
        "Travel for necessary follow-up care",
        "Keep the referring appointment and date of the follow-up visit.",
      ],
      [
        "Visiting a friend in hospital",
        "An ordinary social visit is personal. Exclude it from treatment mileage.",
      ],
      [
        "Vacation recommended for general wellness",
        "Do not count recreational transportation simply because it improves wellbeing.",
      ],
      [
        "Shopping after an appointment",
        "Remove the extra miles driven for personal shopping.",
      ],
    ],
    example:
      "A patient makes ten 20-mile treatment trips before July and eight 30-mile trips afterward. Six January appointments require 20 miles each. These figures represent transportation estimates before insurance payments or any itemized deduction limitations.",
    distance: [200, 240, 120],
    checks: [
      "Use an appointment reference instead of a diagnosis. Retain sensitive provider paperwork separately from a log shared with others.",
      "Match insurer transportation payments to the visit dates. Flag reimbursed portions before totaling out-of-pocket expenses.",
      "Use the medical column for each period. Applying a business rate to recurring therapy trips can materially overstate the estimate.",
    ],
    faq: [
      [
        "Can I count a companion’s car separately?",
        "Review whether their presence was necessary under Publication 502. Keep the reason and separate receipts.",
      ],
      [
        "What about parking at the hospital?",
        "Save parking and toll receipts separately for review. Do not convert dollars into miles.",
      ],
      [
        "Is this amount automatically deductible?",
        "Medical expense thresholds, itemizing and reimbursement rules can limit the amount.",
      ],
      [
        "How do I record recurring therapy?",
        "Duplicate the route, then confirm the date and distance for each attended session. Remove cancellations.",
      ],
    ],
  },
  11: {
    heading: "Tie each drive to a volunteer assignment",
    lead: "Start with the organization and the service you provided. A route that benefits a neighbor may look identical to a nonprofit delivery route. Keep the assignment record that explains who arranged the work and whether any costs were repaid.",
    rows: [
      [
        "Meals delivered for a qualified charity",
        "Retain the route assignment and record the unreimbursed service miles.",
      ],
      [
        "Collecting supplies for a food pantry",
        "Keep the coordinator’s request and the actual collection route.",
      ],
      [
        "Driving between scheduled service sites",
        "Include the documented transfer once, even when two teams share the load.",
      ],
      [
        "Helping a friend move independently",
        "Personal assistance outside a qualified organization generally does not qualify.",
      ],
      [
        "Sightseeing after a volunteer shift",
        "Exclude the private excursion and keep the service itinerary separate.",
      ],
      [
        "Mileage fully repaid by the charity",
        "Mark as reimbursed and exclude from unreimbursed mileage.",
      ],
    ],
    example:
      "A food bank volunteer drives twelve 15-mile routes in spring and ten 22-mile routes in autumn. January adds eight 20-mile routes. The charity rate stays the same across these periods, so the split also checks the annual service record.",
    distance: [180, 220, 160],
    checks: [
      "Confirm the organization’s status and save the volunteer schedule. A fundraising flyer alone may not establish the relationship.",
      "Separate the value of your time from actual vehicle travel. Hours on duty cannot be converted into deductible miles.",
      "Keep receipts and acknowledgments where required. Review Publication 526 before combining cash donations with volunteer travel.",
    ],
    faq: [
      [
        "Does the July business increase apply?",
        "No. Use the charitable rate of 14 cents for each period shown.",
      ],
      [
        "Can I include passengers’ miles?",
        "One vehicle journey creates one distance regardless of the number of volunteers riding along.",
      ],
      [
        "What if I receive a partial payment?",
        "Record the payment separately and review the remaining unreimbursed cost before claiming anything.",
      ],
      [
        "Where do I record the charity name?",
        "Put the organization and assignment code in the purpose field so exports can be grouped by recipient.",
      ],
    ],
  },
  12: {
    heading: "Build two estimates from the same driving record",
    lead: "Use the same vehicle and time span for both methods. Separate eligible business miles from total driving, then assemble the costs of operating that vehicle. Compare the results only after checking which methods are available to you.",
    rows: [
      [
        "Documented travel between job sites",
        "Include in business miles under either comparison method.",
      ],
      [
        "Ordinary commuting",
        "Exclude from the business numerator but retain in total vehicle miles.",
      ],
      [
        "Private weekend driving",
        "Include in annual distance so the business percentage stays accurate.",
      ],
      [
        "Fuel and routine maintenance",
        "Collect receipts for the actual method. Avoid adding the same operating costs to standard mileage.",
      ],
      [
        "Vehicle purchase payment",
        "Do not treat the entire purchase price as a routine operating bill. Review depreciation separately.",
      ],
      [
        "Business parking and tolls",
        "Track separately so the same charge never appears twice in the comparison.",
      ],
    ],
    example:
      "A consultant drives 12,000 annual miles, including 6,000 business miles. With $8,400 of eligible shared costs, the simplified actual allocation is 50% × $8,400 = $4,200. Compare that with the split result below. The January comparison holds annual business mileage constant.",
    distance: [2500, 3500, 6000],
    checks: [
      "Enter business miles once for the full year when calculating the expense percentage. A single half-year numerator against annual costs distorts the result.",
      "Check ownership and lease history before changing methods. First-year elections and depreciation choices can affect later eligibility.",
      "Separate directly attributable costs from shared vehicle costs. Ask a preparer to review depreciation and limits before relying on the larger number.",
    ],
    faq: [
      [
        "How do I compare a split year?",
        "Use the split calculator for the standard result and full annual totals for the actual share.",
      ],
      [
        "What if business miles exceed total miles?",
        "Check reversed fields, duplicate routes and missing personal mileage before calculating.",
      ],
      [
        "Can I use bank statements alone?",
        "Keep itemized receipts and mileage records. A payment amount alone may not establish business use.",
      ],
      [
        "Does the larger estimate win?",
        "Only compare eligible methods. Future restrictions and recordkeeping requirements also matter.",
      ],
    ],
  },
  13: {
    heading: "Test what a reviewer could reconstruct",
    lead: "Pick a week at random and set your memory aside. Can someone reading the log tell where you went, how far you drove and why the trip mattered to your work? Match the entries to independent records before reviewing the full year.",
    rows: [
      [
        "Regular office to a customer",
        "Keep the appointment reference and distance between the two work locations.",
      ],
      [
        "Home to the usual workplace",
        "Separate ordinary commuting even when you answer work calls en route.",
      ],
      [
        "Temporary assignment from home",
        "Flag for review. Keep expected duration, location and details of your regular workplace.",
      ],
      [
        "Qualifying home office to job site",
        "Preserve support for principal-place-of-business status and the specific work performed.",
      ],
      [
        "Private detour between appointments",
        "Remove the additional mileage and explain the break in readings.",
      ],
      [
        "Undated monthly mileage estimate",
        "Set aside until dated evidence can support the individual trips.",
      ],
    ],
    example:
      "A bookkeeper matches twenty 12-mile spring visits to service appointments. A fall calendar shows eighteen 20-mile visits, but two were canceled. Only sixteen enter the log. January has ten confirmed 16-mile routes.",
    distance: [240, 320, 160],
    checks: [
      "Replace vague entries such as work with a location, activity and project reference. Keep the original evidence when correcting a record.",
      "Check trip chronology against service invoices. A lower reading after a higher one can indicate swapped vehicles or a transcription error.",
      "Distinguish reconstructed entries from notes made during travel. Preserve calendars and receipts and explain how missing distances were recovered.",
    ],
    faq: [
      [
        "Does a GPS trail prove business purpose?",
        "It supports movement and timing. Add the client, assignment and reason for the visit.",
      ],
      [
        "What if my phone lost several trips?",
        "Use dated supporting records to reconstruct only what you can substantiate. Flag unresolved gaps.",
      ],
      [
        "Should I retain personal trip details?",
        "Keep enough information to explain total vehicle use without adding unnecessary private details.",
      ],
      [
        "Will a signed PDF prevent an audit?",
        "No format guarantees acceptance. Keep the supporting records behind the summary.",
      ],
    ],
  },
};
