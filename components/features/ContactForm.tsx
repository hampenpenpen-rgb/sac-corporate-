"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface FormData {
  name: string;
  company: string;
  email: string;
  type: string;
  message: string;
}

const inquiryTypes = [
  { value: "resale", label: "再販支援について" },
  { value: "ai", label: "AI業務効率化について" },
  { value: "other", label: "その他" },
];

const initialFormData: FormData = {
  name: "",
  company: "",
  email: "",
  type: "",
  message: "",
};

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = "お名前を入力してください。";
    if (!formData.email.trim()) {
      newErrors.email = "メールアドレスを入力してください。";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "正しいメールアドレスの形式で入力してください。";
    }
    if (!formData.type) newErrors.type = "お問い合わせ種別を選択してください。";
    if (!formData.message.trim()) newErrors.message = "お問い合わせ内容を入力してください。";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // Dummy submission
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-16 px-8 border border-border">
        <div className="w-px h-12 bg-accent mx-auto mb-8" />
        <h3 className="text-xl font-light text-primary tracking-wider ja-text mb-4">
          お問い合わせを受け付けました
        </h3>
        <p className="text-secondary text-sm leading-relaxed ja-text mb-8">
          内容を確認のうえ、担当者よりご連絡いたします。
          <br />
          通常2〜3営業日以内にご返信いたします。
        </p>
        <button
          onClick={() => {
            setFormData(initialFormData);
            setSubmitted(false);
          }}
          className="text-accent-soft text-sm tracking-wider hover:text-accent transition-colors"
        >
          別のお問い合わせをする
        </button>
      </div>
    );
  }

  const inputClasses = "w-full bg-surface border border-border text-primary text-sm px-4 py-3 focus:outline-none focus:border-accent transition-colors duration-300 placeholder:text-secondary/40 tracking-wide";
  const labelClasses = "block text-secondary text-xs tracking-wider mb-2";
  const errorClasses = "text-red-400 text-xs mt-1.5 tracking-wide";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Name */}
      <div>
        <label htmlFor="name" className={labelClasses}>
          お名前 <span className="text-accent ml-1">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="山田 太郎"
          className={inputClasses}
          autoComplete="name"
        />
        {errors.name && <p className={errorClasses}>{errors.name}</p>}
      </div>

      {/* Company */}
      <div>
        <label htmlFor="company" className={labelClasses}>
          会社名 / 屋号
          <span className="text-secondary/50 ml-2 text-xs">（任意）</span>
        </label>
        <input
          id="company"
          name="company"
          type="text"
          value={formData.company}
          onChange={handleChange}
          placeholder="株式会社〇〇"
          className={inputClasses}
          autoComplete="organization"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClasses}>
          メールアドレス <span className="text-accent ml-1">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="example@email.com"
          className={inputClasses}
          autoComplete="email"
        />
        {errors.email && <p className={errorClasses}>{errors.email}</p>}
      </div>

      {/* Type */}
      <div>
        <label htmlFor="type" className={labelClasses}>
          お問い合わせ種別 <span className="text-accent ml-1">*</span>
        </label>
        <select
          id="type"
          name="type"
          value={formData.type}
          onChange={handleChange}
          className={`${inputClasses} appearance-none cursor-pointer`}
        >
          <option value="" disabled>
            種別を選択してください
          </option>
          {inquiryTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
        {errors.type && <p className={errorClasses}>{errors.type}</p>}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClasses}>
          お問い合わせ内容 <span className="text-accent ml-1">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={formData.message}
          onChange={handleChange}
          placeholder="ご相談内容をご記入ください。"
          className={`${inputClasses} resize-none leading-relaxed`}
        />
        {errors.message && <p className={errorClasses}>{errors.message}</p>}
      </div>

      <Button
        type="submit"
        variant="outline"
        size="lg"
        disabled={loading}
        className="w-full sm:w-auto"
      >
        {loading ? "送信中..." : "送信する"}
      </Button>
    </form>
  );
}
