import React from "react";
import Field from "./Field";
import useLanguage from "../../hooks/useLanguage";

export default function RirekishoDocument({
  data,
  onFieldChange,
  onPhotoChange,
}) {
  const { text } = useLanguage();
  const { fields } = text;

  return (
    <div className="editor-fields">
      <Field label={fields.date} value={data.date} onChange={(value) => onFieldChange("date", value)} />
      <div className="editor-field editor-field-wide">
        <span>{text.photo}</span>
        <label className="photo-picker">
          <input
            className="sr-only"
            type="file"
            accept="image/*"
            aria-label={text.choosePhoto}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onPhotoChange(file);
              event.target.value = "";
            }}
          />
          <span className="photo-picker-action">{text.choosePhoto}</span>
          <span aria-live="polite">{data.photoDataUrl ? text.photoAttached : text.noPhoto}</span>
        </label>
        {data.photoDataUrl && (
          <button
            className="editor-action"
            type="button"
            onClick={() => onFieldChange("photoDataUrl", "")}
          >
            {text.removePhoto}
          </button>
        )}
      </div>
      <Field label={fields.name} value={data.name} onChange={(value) => onFieldChange("name", value)} />
      <Field label={fields.furigana} value={data.furigana} onChange={(value) => onFieldChange("furigana", value)} />
      <Field label={fields.birthDate} value={data.birthDate} onChange={(value) => onFieldChange("birthDate", value)} />
      <Field label={fields.gender} value={data.gender} onChange={(value) => onFieldChange("gender", value)} />
      <Field label={fields.postalCode} value={data.postalCode} onChange={(value) => onFieldChange("postalCode", value)} />
      <Field label={fields.addressFurigana} value={data.addressFurigana || ""} onChange={(value) => onFieldChange("addressFurigana", value)} />
      <Field label={fields.address} value={data.address} onChange={(value) => onFieldChange("address", value)} multiline />
      <Field label={fields.phone} value={data.phone} onChange={(value) => onFieldChange("phone", value)} />
      <Field label={fields.email} value={data.email} onChange={(value) => onFieldChange("email", value)} />
      <Field label={fields.desiredRole} value={data.desiredRole} onChange={(value) => onFieldChange("desiredRole", value)} />
      <Field label={fields.summary} value={data.summary} onChange={(value) => onFieldChange("summary", value)} multiline />
      <Field label={fields.skills} value={data.skills} onChange={(value) => onFieldChange("skills", value)} multiline />
      <Field label={fields.education} value={data.education} onChange={(value) => onFieldChange("education", value)} multiline />
      <Field label={fields.workHistory} value={data.workHistory} onChange={(value) => onFieldChange("workHistory", value)} multiline />
      <Field label={fields.certifications} value={data.certifications} onChange={(value) => onFieldChange("certifications", value)} multiline />
      <Field label={fields.motivation} value={data.motivation} onChange={(value) => onFieldChange("motivation", value)} multiline />
      <Field label={fields.selfPr} value={data.selfPr} onChange={(value) => onFieldChange("selfPr", value)} multiline />
      <Field label={fields.requests} value={data.requests} onChange={(value) => onFieldChange("requests", value)} multiline />
    </div>
  );
}
