/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { personalInfo, skills } from '../data';
import {
  Mail,
  MapPin,
  Globe,
  Github,
  Linkedin,
  Download,
  Printer,
  ArrowLeft,
} from 'lucide-react';

const experiences = [
  {
    title: 'Freelance Web Developer',
    company: 'Self-Employed',
    period: '2022 - Present',
    description: [
      'Developed responsive websites and web applications for various clients',
      'Built e-commerce platforms with payment gateway integration',
      'Created custom CMS solutions tailored to client needs',
    ],
  },
  {
    title: 'Junior Frontend Developer',
    company: 'Tech Startup',
    period: '2021 - 2022',
    description: [
      'Collaborated with design team to implement pixel-perfect UI components',
      'Optimized web performance and improved page load times by 40%',
      'Participated in code reviews and agile development processes',
    ],
  },
];

const education = [
  {
    degree: 'Bachelor of Computer Science',
    institution: 'University of Technology',
    period: '2018 - 2022',
    description: 'Focused on Software Engineering and Web Development',
  },
];

const certifications = [
  'Meta Frontend Developer Professional Certificate',
  'AWS Cloud Practitioner',
  'Google UX Design Certificate',
];

export default function CVPage() {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Print/Download Controls - Hidden when printing */}
      <div className="print:hidden fixed top-4 right-4 flex gap-2 z-50">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-lg"
        >
          <Printer className="w-4 h-4" />
          Print
        </button>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors shadow-lg"
        >
          <Download className="w-4 h-4" />
          Save as PDF
        </button>
        <a
          href="/"
          className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors shadow-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </a>
      </div>

      {/* CV Content */}
      <div className="max-w-[210mm] mx-auto bg-white shadow-2xl print:shadow-none">
        <div className="p-8 print:p-6">
          {/* Header */}
          <header className="border-b-2 border-indigo-600 pb-6 mb-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {personalInfo.name}
            </h1>
            <p className="text-xl text-indigo-600 font-medium mb-4">
              {personalInfo.title}
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1 hover:text-indigo-600"
              >
                <Mail className="w-4 h-4" />
                {personalInfo.email}
              </a>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {personalInfo.location}
              </span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-indigo-600"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-indigo-600"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={personalInfo.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-indigo-600"
              >
                <Globe className="w-4 h-4" />
                Portfolio
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide border-b border-gray-300 pb-1 mb-3">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {personalInfo.bio}
            </p>
          </section>

          {/* Skills */}
          <section className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide border-b border-gray-300 pb-1 mb-3">
              Technical Skills
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((category) => (
                <div key={category.category}>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    {category.category}
                  </h3>
                  <div className="flex flex-wrap gap-1">
                    {category.items.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide border-b border-gray-300 pb-1 mb-3">
              Work Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                      <p className="text-indigo-600 text-sm">{exp.company}</p>
                    </div>
                    <span className="text-gray-500 text-sm">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide border-b border-gray-300 pb-1 mb-3">
              Education
            </h2>
            <div className="space-y-3">
              {education.map((edu, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                      <p className="text-indigo-600 text-sm">{edu.institution}</p>
                    </div>
                    <span className="text-gray-500 text-sm">{edu.period}</span>
                  </div>
                  <p className="text-gray-700 text-sm">{edu.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide border-b border-gray-300 pb-1 mb-3">
              Certifications
            </h2>
            <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
              {certifications.map((cert, index) => (
                <li key={index}>{cert}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 10mm;
          }
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
}
