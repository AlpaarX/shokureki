import React from "react";
import { Plus, X } from "lucide-react";
import Field from "./Field";
import useLanguage from "../../hooks/useLanguage";

export default function ShokumuDocument({
  data,
  experiences,
  onAddExperience,
  onFieldChange,
  onRemoveExperience,
  onUpdateExperience,
}) {
  const { text } = useLanguage();
  const { fields } = text;

  return (
    <div className="editor-fields">
      <Field label={fields.date} value={data.date} onChange={(value) => onFieldChange("date", value)} />
      <Field label={fields.name} value={data.name} onChange={(value) => onFieldChange("name", value)} />
      <Field label={fields.summary} value={data.summary} onChange={(value) => onFieldChange("summary", value)} multiline />
      <Field label={fields.careerSkills} value={data.skills} onChange={(value) => onFieldChange("skills", value)} multiline />
      {experiences.map((experience, index) => (
        <fieldset className="experience-fields" key={experience.id || index}>
          <legend className="experience-title">
            <span className="inline-flex items-center gap-2">
              {text.experience(index + 1)}
              {experiences.length > 1 && (
                <button
                  className="version-close"
                  type="button"
                  onClick={() => onRemoveExperience(index)}
                  title={text.removeExperience(index + 1)}
                  aria-label={text.removeExperience(index + 1)}
                >
                  <X size={14} />
                </button>
              )}
            </span>
          </legend>
          <Field label={fields.period} value={experience.period} onChange={(value) => onUpdateExperience(index, "period", value)} />
          <Field label={fields.company} value={experience.company} onChange={(value) => onUpdateExperience(index, "company", value)} />
          <Field label={fields.business} value={experience.business} onChange={(value) => onUpdateExperience(index, "business", value)} multiline />
          <Field label={fields.employmentType} value={experience.employmentType} onChange={(value) => onUpdateExperience(index, "employmentType", value)} />
          <Field label={fields.role} value={experience.role} onChange={(value) => onUpdateExperience(index, "role", value)} />
          <Field label={fields.responsibilities} value={experience.responsibilities} onChange={(value) => onUpdateExperience(index, "responsibilities", value)} multiline />
          <Field label={fields.achievements} value={experience.achievements} onChange={(value) => onUpdateExperience(index, "achievements", value)} multiline />
          <Field label={fields.technologies} value={experience.technologies} onChange={(value) => onUpdateExperience(index, "technologies", value)} multiline />
        </fieldset>
      ))}
      <button
        className="editor-action"
        type="button"
        onClick={onAddExperience}
      >
        <Plus size={16} /> {text.addExperience}
      </button>
      <Field label={fields.selfPr} value={data.selfPr} onChange={(value) => onFieldChange("selfPr", value)} multiline />
      <Field label={fields.languages} value={data.certifications} onChange={(value) => onFieldChange("certifications", value)} multiline />
    </div>
  );
}
