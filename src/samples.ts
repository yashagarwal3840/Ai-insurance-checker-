import { PolicyAnalysis } from "./types";

export interface SamplePolicy {
  id: string;
  title: string;
  subtitle: string;
  provider: string;
  type: string;
  analysis: PolicyAnalysis;
}

export const SAMPLE_POLICIES: SamplePolicy[] = [
  {
    id: "health-platinum",
    title: "MetroHealth Elite HMO",
    subtitle: "Comprehensive individual health coverage policy",
    provider: "MetroHealth Assurance Corp",
    type: "Health Insurance",
    analysis: {
      meta: {
        policyType: "Health Insurance (HMO)",
        insurer: "MetroHealth Assurance Corp",
        coveragePeriod: "12 Months (Renewable annually)",
        ownerName: "Sarah Jenkins",
        policyNumber: "MH-8921-992",
        premiumAmount: "$125 / Month"
      },
      executiveSummary: "This is a premium individual Health Maintenance Organization (HMO) plan designed to offer comprehensive medical care through a designated network. It provides exceptional preventative care with zero co-pays, but places strict limits on out-of-network services and requires primary care physician (PCP) referrals for all specialist visits.",
      covers: [
        "100% covered preventative care, immunizations, and annual physical exams.",
        "Primary Care visits with a flat $15 co-pay, no deductible required.",
        "Emergency Room visits covered at 90% after meeting the annual deductible.",
        "Prescription drug benefits structured in four clear cost tiers.",
        "Mental health counseling and physical therapy up to 30 sessions per year."
      ],
      doesNotCover: [
        "Any non-emergency care received from out-of-network providers (0% coverage).",
        "Cosmetic procedures, elective surgeries, and experimental drug treatments.",
        "Alternative medicines, acupuncture, and routine dental/vision for adults.",
        "Private hospital rooms unless medically necessary and pre-approved."
      ],
      waitingPeriods: "No waiting period for preventative services or PCP visits. There is a 6-month waiting period for pre-existing conditions unless you had continuous prior coverage.",
      claimLimits: "No lifetime maximum limit on essential health benefits. The annual out-of-pocket maximum is capped at a customer-friendly $4,500 per individual.",
      deductibles: "$1,500 individual annual deductible. This must be paid first before the insurance begins paying for hospital stays, surgeries, or emergency room care.",
      importantConditions: [
        "You MUST select a Primary Care Physician (PCP) from their network upon enrollment.",
        "You MUST obtain a written referral from your PCP before visiting any medical specialist.",
        "Non-emergency hospital stays require pre-authorization at least 7 business days in advance."
      ],
      hiddenRisks: [
        "Network Restriction: Using any doctor outside the HMO network results in 100% out-of-pocket costs, except for true life-threatening emergencies.",
        "Referral Gotcha: If you see a specialist without an official PCP referral, your entire claim will be denied, even if the specialist is in-network."
      ],
      beforeClaim: [
        "Always confirm your physician is currently in-network by checking the MetroHealth portal, as directories change.",
        "Ensure your PCP referral is officially logged in the insurance database before scheduling specialist appointments.",
        "Keep a detailed log of dates, names of agents spoken to, and pre-authorization numbers."
      ],
      overallVerdict: {
        score: 8,
        verdict: "Great HMO but strict network rules",
        explanation: "This policy offers highly favorable financial protection with a low out-of-pocket maximum and excellent preventative coverage. However, the HMO structure is rigid. If you value flexibility in choosing doctors without referrals, this is not the right fit. If you are comfortable staying in-network, it is a top-tier plan."
      }
    }
  },
  {
    id: "auto-safedrive",
    title: "SafeDrive Premium Plus",
    subtitle: "Comprehensive and collision auto coverage policy",
    provider: "Apex Mutual Auto",
    type: "Auto Insurance",
    analysis: {
      meta: {
        policyType: "Auto Insurance (Comprehensive & Collision)",
        insurer: "Apex Mutual Auto",
        coveragePeriod: "6 Months",
        ownerName: "Robert Vance",
        policyNumber: "APX-45920-SD",
        premiumAmount: "$89 / Month"
      },
      executiveSummary: "This is a premium, full-coverage auto insurance policy offering high liability limits, comprehensive damage protection, collision coverage, and built-in roadside assistance. It is designed for drivers seeking complete peace of mind, though it features strict guidelines on driver exclusion and vehicle modifications.",
      covers: [
        "Collision damage to your vehicle, up to the actual cash value, minus deductible.",
        "Comprehensive coverage (theft, vandalism, animal strikes, glass breakage).",
        "Bodily Injury liability up to $250,000 per person and $500,000 per accident.",
        "Property Damage liability covered up to $100,000.",
        "Full 24/7 roadside assistance, towing (up to 50 miles), and flat-tire repair."
      ],
      doesNotCover: [
        "Wear and tear, mechanical breakdowns, or electrical failures not caused by an accident.",
        "Damage occurring while the vehicle is being used for commercial purposes, including ride-sharing (Uber/Lyft) without a special rider.",
        "Personal belongings left inside the vehicle that are stolen or damaged.",
        "Accidents occurring while the driver is under the influence or engaged in street racing."
      ],
      waitingPeriods: "Coverage is active immediately upon policy inception and payment of the first premium. No waiting periods apply.",
      claimLimits: "Apex will pay up to the Actual Cash Value (ACV) of your vehicle for total loss. Roadside assistance towing is capped at a maximum of 3 times per 6-month period.",
      deductibles: "$500 deductible for collision claims; $250 deductible for comprehensive claims. Zero deductible for safety glass windshield replacement.",
      importantConditions: [
        "All household members of driving age MUST be disclosed and listed on the policy.",
        "You must report any accident to Apex within 48 hours, regardless of who was at fault.",
        "Repairs must be completed at an Apex-certified repair facility to guarantee the repair work lifetime warranty."
      ],
      hiddenRisks: [
        "Unlisted Driver Exclusion: If an unlisted family member living with you drives the car and crashes, Apex can legally deny the entire claim.",
        "OEM Parts Clause: The policy permits Apex to use aftermarket or recycled parts for repairs rather than original factory parts, unless you pay an extra premium."
      ],
      beforeClaim: [
        "Take clear, wide-angle photos of the accident scene, vehicle damage, and the other driver's license plate.",
        "Always file a police report, even for minor scrapes, as it provides an objective account that speeds up claim approval.",
        "Obtain a repair estimate from an Apex-approved shop to prevent disagreements over repair labor rates."
      ],
      overallVerdict: {
        score: 9,
        verdict: "Outstanding Full Coverage",
        explanation: "An exceptionally solid policy with highly protective liability limits and a generous safety glass replacement program. The roadside perks are top-tier. Just ensure you list all drivers in your household and avoid using the vehicle for commercial gig work unless you add the ride-share endorsement."
      }
    }
  },
  {
    id: "pet-pawscare",
    title: "PawsCare Complete Protection",
    subtitle: "Accident and illness pet insurance plan",
    provider: "Paws & Claws Mutual",
    type: "Pet Insurance",
    analysis: {
      meta: {
        policyType: "Pet Insurance (Accident & Illness)",
        insurer: "Paws & Claws Mutual",
        coveragePeriod: "12 Months",
        ownerName: "Emily Watson",
        policyNumber: "PC-99823-PAW",
        premiumAmount: "$45 / Month"
      },
      executiveSummary: "This is a comprehensive pet medical insurance policy covering veterinary treatments, surgeries, and prescriptions for accidents and sudden illnesses. It operates on a reimbursement model with a highly customizable reimbursement rate, but features standard pre-existing condition exclusions.",
      covers: [
        "Emergency surgeries, hospitalizations, and specialized veterinary treatments.",
        "Diagnostic tests (X-rays, MRIs, bloodwork) for unexplained sickness.",
        "Cancer treatments, chemotherapy, and radiation therapy.",
        "FDA-approved prescription medications prescribed by a licensed vet.",
        "Treatment for accidental ingestion, broken bones, and toxic exposures."
      ],
      doesNotCover: [
        "Pre-existing conditions that showed symptoms prior to policy start or during the waiting period.",
        "Routine or preventative wellness care (vaccines, spay/neuter, teeth cleaning) unless the optional wellness rider is purchased.",
        "Grooming, food, dietary supplements, and behavioral training.",
        "Boarding or kennel costs, even if the pet is recovering from a surgery."
      ],
      waitingPeriods: "Very strict: 3 days for accident coverage, 14 days for illness coverage, and a 6-month waiting period for cruciate ligament/joint issues.",
      claimLimits: "A generous annual limit of $10,000. There is no lifetime maximum limit.",
      deductibles: "A $250 annual deductible. Once met, the insurance reimburses 80% of eligible veterinary bills, meaning your co-insurance responsibility is 20%.",
      importantConditions: [
        "You must take your pet for an annual veterinary check-up and follow all preventative care recommendations.",
        "Medical records from the pet's first vet visit after policy start must be sent to PawsCare.",
        "Claims must be submitted within 90 days of the treatment date."
      ],
      hiddenRisks: [
        "Cruciate Ligament Wait: The 6-month waiting period for joint issues is exceptionally long. Any knee issue occurring in month 5 will be permanently excluded.",
        "Curable Pre-existing Clause: If a temporary issue like an ear infection occurs before the policy starts, it is deemed 'pre-existing' and excluded, even if fully cured."
      ],
      beforeClaim: [
        "Request a complete veterinary invoice with detailed, itemized treatment descriptions.",
        "Ensure the vet notes contain clear diagnoses rather than just symptom lists to avoid review delays.",
        "Verify your pet's full medical history from prior vets is on file with PawsCare to head off pre-existing checks."
      ],
      overallVerdict: {
        score: 7,
        verdict: "Solid standard pet protection",
        explanation: "A standard, highly reliable pet insurance plan that covers major accidents and critical illnesses nicely. The annual deductible is reasonable, and the lack of a lifetime limit is great. However, you must be extremely mindful of the initial waiting periods and have your vet record everything with absolute clarity."
      }
    }
  }
];
