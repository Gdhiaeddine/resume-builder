'use client'

import { motion } from 'framer-motion'
import { Callout } from './Callout'
import { ComparisonTable } from './ComparisonTable'
import { ArticleAds } from './ArticleAds'
import Link from 'next/link'

export function ArticleContent() {
  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="prose prose-lg max-w-none prose-headings:scroll-mt-24 prose-headings:text-foreground prose-p:text-muted-foreground prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground prose-img:rounded-2xl"
    >
      {/* Introduction */}
      <section id="introduction">
        <p className="text-lg first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:mt-1">
          Writing a professional resume in 2026 requires a strategic approach that
          balances compelling content with ATS optimization. Whether you are a
          seasoned executive or a fresh graduate entering the workforce, your resume
          is often the first impression you make on potential employers. In this
          comprehensive guide, we will walk you through every step of creating a
          resume that not only passes automated screening systems but also captures
          the attention of hiring managers.
        </p>
      </section>

      <ArticleAds position="top" />

      {/* Choose Format */}
      <section id="choose-format">
        <h2>Choose the Right Resume Format</h2>
        <p>
          The first decision you need to make is which resume format to use. There
          are three main formats, each suited for different career situations:
        </p>

        <ComparisonTable
          headers={['Format', 'Best For', 'ATS Friendly', 'Shows Growth']}
          rows={[
            {
              label: 'Reverse-Chronological',
              values: ['Most professionals', true, true],
            },
            {
              label: 'Functional',
              values: ['Career changers', true, false],
            },
            {
              label: 'Combination',
              values: ['Experienced professionals', true, true],
            },
          ]}
        />

        <p>
          The <strong>reverse-chronological format</strong> is the most widely used
          and recommended by recruiters. It lists your most recent experience first,
          making it easy for both ATS systems and human reviewers to understand your
          career progression.
        </p>

        <Callout type="tip" title="Pro Tip">
          Always match your resume format to the job requirements. If the job
          description emphasizes specific skills, consider a skills-based format
          that highlights those abilities prominently.
        </Callout>
      </section>

      {/* Contact Info */}
      <section id="contact-info">
        <h2>Include Contact Information</h2>
        <p>
          Your contact information should be easy to find and professional. Include:
        </p>
        <ul>
          <li>Full name (as you want it to appear)</li>
          <li>Professional email address</li>
          <li>Phone number with area code</li>
          <li>LinkedIn profile URL</li>
          <li>Portfolio or personal website (if applicable)</li>
          <li>Location (city and state/country)</li>
        </ul>

        <Callout type="warning" title="Important">
          Never include personal information like your age, marital status, or
          Social Security number. This information is not needed and could lead to
          bias.
        </Callout>
      </section>

      {/* Resume Summary */}
      <section id="resume-summary">
        <h2>Write a Compelling Resume Summary</h2>
        <p>
          Your resume summary is a 2-3 sentence overview of your professional
          background, key skills, and career objectives. It is placed at the top of
          your resume and should immediately grab the reader's attention.
        </p>

        <div className="my-6 rounded-2xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground mb-2">Example Summary:</p>
          <p className="text-foreground italic border-l-4 border-primary pl-4">
            "Results-driven Marketing Manager with 8+ years of experience leading
            cross-functional teams and driving 40% revenue growth through innovative
            digital campaigns. Expert in SEO, content strategy, and data analytics,
            with a proven track record of exceeding KPIs."
          </p>
        </div>

        <p>
          A strong summary should be:
        </p>
        <ul>
          <li><strong>Specific:</strong> Quantify your achievements whenever possible</li>
          <li><strong>Relevant:</strong> Tailor it to the job you are applying for</li>
          <li><strong>Concise:</strong> Keep it under 3 sentences</li>
          <li><strong>Impactful:</strong> Lead with your most impressive accomplishment</li>
        </ul>
      </section>

      {/* Inline CTA */}
      <div className="my-10 rounded-3xl bg-gradient-to-br from-primary via-blue-600 to-primary p-8 text-center">
        <h3 className="text-xl font-bold text-white mb-2">Create Your Resume Free</h3>
        <p className="text-white/80 mb-6">
          Use our ATS-optimized templates to build a professional resume in minutes.
        </p>
        <Link
          href="/create"
          className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-primary hover:bg-white/90 transition-colors"
        >
          Start Building →
        </Link>
      </div>

      {/* Work Experience */}
      <section id="work-experience">
        <h2>Highlight Your Work Experience</h2>
        <p>
          Your work experience section is the most important part of your resume.
          Each entry should include your job title, company name, location, dates
          of employment, and 3-5 bullet points describing your responsibilities
          and achievements.
        </p>

        <div className="my-6 rounded-2xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground mb-2">Example Entry:</p>
          <div className="space-y-2">
            <p className="font-semibold text-foreground">Senior Marketing Manager</p>
            <p className="text-sm text-primary">TechCorp Inc. | San Francisco, CA</p>
            <p className="text-sm text-muted-foreground">Jan 2022 – Present</p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Led a team of 12 marketers to execute multi-channel campaigns</li>
              <li>Increased organic traffic by 150% through SEO optimization</li>
              <li>Managed $2M annual marketing budget with 40% ROI improvement</li>
              <li>Implemented marketing automation that reduced manual tasks by 60%</li>
            </ul>
          </div>
        </div>

        <Callout type="success" title="Power Words">
          Use action verbs like "Led," "Increased," "Implemented," "Optimized,"
          and "Achieved" to make your bullet points more impactful. Avoid passive
          language like "Responsible for."
        </Callout>
      </section>

      <ArticleAds position="middle" />

      {/* Education */}
      <section id="education">
        <h2>Add Your Education</h2>
        <p>
          For experienced professionals, education should be brief. Include your
          degree, institution name, and graduation date. If you are a recent
          graduate, you can add relevant coursework, honors, and GPA (if 3.5 or
          higher).
        </p>
        <div className="my-6 rounded-2xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground mb-2">Example:</p>
          <div>
            <p className="font-semibold text-foreground">
              Bachelor of Science in Computer Science
            </p>
            <p className="text-sm text-primary">Stanford University</p>
            <p className="text-sm text-muted-foreground">Graduated: May 2018 | GPA: 3.8</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills">
        <h2>List Your Skills</h2>
        <p>
          Include 8-12 relevant skills that match the job description. Organize
          them into categories and include both hard skills (technical abilities)
          and soft skills (interpersonal abilities).
        </p>
        <div className="my-6 flex flex-wrap gap-2">
          {[
            'JavaScript',
            'React',
            'Node.js',
            'TypeScript',
            'Python',
            'AWS',
            'Docker',
            'Git',
            'SQL',
            'Agile',
            'Leadership',
            'Communication',
          ].map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* ATS Optimization */}
      <section id="ats-optimization">
        <h2>Optimize for ATS Systems</h2>
        <p>
          Applicant Tracking Systems (ATS) are software programs that scan and
          filter resumes before they reach human recruiters. Over 75% of resumes
          are rejected by ATS before a hiring manager sees them. Here is how to
          ensure your resume passes:
        </p>

        <section id="keywords">
          <h3>Use Relevant Keywords</h3>
          <p>
            Analyze the job description and include relevant keywords naturally in
            your resume. ATS systems scan for specific skills, job titles, and
            qualifications.
          </p>
        </section>

        <section id="formatting">
          <h3>Formatting Best Practices</h3>
          <ul>
            <li>Use standard section headings (Experience, Education, Skills)</li>
            <li>Stick to common fonts like Arial, Calibri, or Times New Roman</li>
            <li>Avoid tables, columns, and complex formatting</li>
            <li>Use standard bullet points instead of symbols</li>
            <li>Save as PDF or Word document</li>
          </ul>
        </section>

        <Callout type="info" title="ATS Score">
          Use our free ATS Resume Checker to see how your resume scores against
          applicant tracking systems. Get personalized recommendations to improve
          your chances.
        </Callout>
      </section>

      {/* Common Mistakes */}
      <section id="common-mistakes">
        <h2>Common Resume Mistakes to Avoid</h2>
        <p>
          Even small mistakes can cost you an interview. Here are the most common
          resume errors to avoid:
        </p>
        <ol>
          <li><strong>Typos and grammatical errors</strong> — Always proofread multiple times</li>
          <li><strong>Using an unprofessional email</strong> — Use firstname.lastname@email.com</li>
          <li><strong>Including irrelevant information</strong> — Keep it focused on the job</li>
          <li><strong>Using an objective instead of a summary</strong> — Summaries are more impactful</li>
          <li><strong>Making it too long</strong> — Stick to 1-2 pages maximum</li>
          <li><strong>Not quantifying achievements</strong> — Use numbers and percentages</li>
          <li><strong>Using generic descriptions</strong> — Tailor each resume to the job</li>
        </ol>
      </section>

      {/* Final Tips */}
      <section id="final-tips">
        <h2>Final Tips for Resume Success</h2>
        <p>
          Before sending your resume, run through this final checklist:
        </p>
        <div className="my-6 rounded-2xl border border-border bg-card p-6">
          <ul className="space-y-3">
            {[
              'Proofread for spelling and grammar errors',
              'Ensure all contact information is correct',
              'Verify dates and job titles are accurate',
              'Check that formatting is consistent throughout',
              'Tailor your resume to the specific job',
              'Save with a professional file name',
              'Test all links (LinkedIn, portfolio, etc.)',
              'Ask someone else to review it',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                  ✓
                </span>
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Conclusion */}
      <section id="conclusion">
        <h2>Conclusion</h2>
        <p>
          Writing a resume in 2026 is about combining compelling content with
          strategic optimization. By following this guide, you will create a
          resume that not only passes ATS systems but also captures the attention
          of hiring managers. Remember to tailor each resume to the specific job,
          quantify your achievements, and keep the formatting clean and
          professional.
        </p>
        <p>
          Ready to put these tips into action? Our free resume builder makes it
          easy to create a professional resume with ATS-optimized templates and
          AI-powered writing assistance.
        </p>
      </section>
    </motion.article>
  )
}
