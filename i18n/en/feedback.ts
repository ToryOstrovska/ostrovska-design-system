import { FEEDBACK_MAX_LENGTH, FEEDBACK_MIN_LENGTH, POSITION_MAX_LENGTH } from "../../lib/feedback-form";

export const feedback = {
  meta: {
    title: "Leave a testimonial – Viktoriia Ostrovska",
    description:
      "Have we worked together? Write a few sentences about it. Your testimonial will appear on the site after I approve it.",
  },
  title: "Leave a testimonial",
  lead: "Your testimonial will appear on the site after I approve it. Thank you for your time!",
  name: { label: "First and last name", placeholder: "Olena Koval" },
  position: {
    label: "Role and company",
    placeholder: "Product Manager, Shop.ua",
    hint: `Up to ${POSITION_MAX_LENGTH} characters`,
  },
  email: {
    label: "Your email",
    placeholder: "name@company.com",
    hint: "Not shown on the site. I need it in case I have a question or you want the testimonial removed.",
  },
  relation: "We worked together as",
  relations: {
    client: "Client",
    colleague: "Colleague",
    mentor: "Mentor",
    lecturer: "Lecturer",
    other: "Other",
  },
  relationOther: { label: "Tell me how", placeholder: "For example: we studied together" },
  message: {
    label: "Testimonial",
    placeholder: "What was helpful about working together?",
    hint: `From ${FEEDBACK_MIN_LENGTH} to ${FEEDBACK_MAX_LENGTH} characters`,
  },
  consent:
    "I agree that my testimonial, name, role, company and how we worked together will be published on this site. I can withdraw my consent at any time.",
  submit: "Send testimonial",
  cancel: "Cancel",
  failureTitle: "Your testimonial wasn’t sent",
  successTitle: "Thank you for your testimonial!",
  successText:
    "I’ll read it and publish it on the site within a few days. If I have a question, I’ll write to your email.",
  successHome: "Go to homepage",
  stickerAlt: "A fox holding a heart, drawn by Tosha",
  errors: {
    nameEmpty: "Enter your first and last name",
    positionEmpty: "Enter your role and company",
    positionTooLong: `Role and company must be no longer than ${POSITION_MAX_LENGTH} characters`,
    relationEmpty: "Choose how we worked together",
    relationOtherEmpty: "Tell me how we worked together",
    messageEmpty: "Write your testimonial",
    messageTooShort: `The testimonial must be at least ${FEEDBACK_MIN_LENGTH} characters long`,
    messageTooLong: `The testimonial must be no longer than ${FEEDBACK_MAX_LENGTH} characters`,
    consentEmpty: "Please agree to the publication of your testimonial",
  },
};
