"""Company-side configuration: agent identity, wiki, required fields, form."""

COMPANY = {
    "id": "woko",
    "name": "WOKO Student Housing Zürich",
    "agent_name": "WOKO Intake Agent",
    "form_pdf": "forms/housing_application.pdf",
    "wiki": """\
WOKO (Studentische Wohngenossenschaft Zürich) — non-profit student housing cooperative.
- Rooms in shared flats across Zürich (Oerlikon, Höngg, Irchel, Zentrum).
- All rooms are furnished (bed, desk, chair, wardrobe). Kitchens are shared and equipped.
- Rent range: CHF 450-780 per month, all utilities and internet included.
- Deposit: one month's rent, refundable.
- Minimum contract: one semester (6 months). Notice period: 2 months.
- Eligibility: enrolled students of ETH Zürich, UZH, ZHAW and partner institutions.
- Applications are processed in 5-10 working days. Waiting list applies for Zentrum.
- Move-in dates are always the 1st or 16th of a month.
- Pets are not allowed. Smoking is not allowed inside buildings.
""",
    # Ordered: batches of 4; the demo persona deliberately misses move_in_date
    # and room_type (batch 3) so the WhatsApp escalation asks both in one message.
    "required_fields": [
        {"key": "full_name",            "label": "Full name"},
        {"key": "date_of_birth",        "label": "Date of birth"},
        {"key": "nationality",          "label": "Nationality"},
        {"key": "email",                "label": "Email address"},
        {"key": "phone",                "label": "Phone number"},
        {"key": "current_address",      "label": "Current address"},
        {"key": "university",           "label": "University / institution"},
        {"key": "study_program",        "label": "Degree program"},
        {"key": "semester",             "label": "Current semester"},
        {"key": "matriculation_number", "label": "Matriculation number"},
        {"key": "move_in_date",         "label": "Desired move-in date"},
        {"key": "room_type",            "label": "Preferred room type / area"},
        {"key": "max_rent",             "label": "Maximum monthly rent (CHF)"},
        {"key": "smoker",               "label": "Smoker (yes/no)"},
        {"key": "guarantor_name",       "label": "Guarantor name"},
        {"key": "guarantor_contact",    "label": "Guarantor contact"},
    ],
}

BATCH_SIZE = 4
