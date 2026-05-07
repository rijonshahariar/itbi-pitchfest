"use client";

import { useState } from "react";
import Section from "./Section";
import Input from "./Input";
import Textarea from "./Textarea";
import SuccessMessage from "./SuccessMessage";

const MOCK_EVENT_DATA = {
  id: 1,
  title: "Industry-Oriented Skills & Innovation Workshop 2026",
  description:
    "Join us for an exciting hackathon where innovative ideas meet practical implementation. Showcase your skills, connect with industry experts, and compete for amazing prizes!",
};

const TEAM_SIZE_OPTIONS = [
  { value: 3, label: "3 Members" },
  { value: 4, label: "4 Members" },
  { value: 5, label: "5 Members" },
];

const initialFormData = {
  // Team Information
  teamName: "",
  teamSize: 3,

  // Team Leader
  leaderName: "",
  leaderPhone: "",
  leaderEmail: "",
  leaderStudentId: "",
  leaderUniversity: "",
  leaderDepartment: "",

  // Other Members (dynamically sized)
  members: [
    { name: "", phone: "", email: "", studentId: "", university: "", department: "" },
    { name: "", phone: "", email: "", studentId: "", university: "", department: "" },
    { name: "", phone: "", email: "", studentId: "", university: "", department: "" },
    { name: "", phone: "", email: "", studentId: "", university: "", department: "" },
  ],

  // Startup Idea
  ideaTitle: "",
  ideaOverview: "",
  targetMarket: "",
  ideaUnique: "",

  // Submission Files
  pitchDeck: null,
  videoPitchLink: "",

  // Payment Info
  leaderTransactionId: "",
  member2TransactionId: "",
  member3TransactionId: "",
  member4TransactionId: "",
  member5TransactionId: "",
};

export default function EventForm({ eventId }) {
  const [formData, setFormData] = useState(initialFormData);

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [pitchDeckFile, setPitchDeckFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const teamSizeValue = parseInt(formData.teamSize);
  const memberCount = teamSizeValue - 1;

  // Handle basic input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Handle team size change
  const handleTeamSizeChange = (e) => {
    const newSize = parseInt(e.target.value);
    const newMemberCount = newSize - 1;

    setFormData((prev) => {
      const newMembers = [...prev.members];

      // Add or remove members as needed
      if (newMemberCount > newMembers.length) {
        // Add new members
        for (let i = newMembers.length; i < newMemberCount; i++) {
          newMembers.push({
            name: "",
            phone: "",
            email: "",
            studentId: "",
            university: "",
            department: "",
          });
        }
      } else if (newMemberCount < newMembers.length) {
        // Remove members
        newMembers.length = newMemberCount;
      }

      return {
        ...prev,
        teamSize: newSize,
        members: newMembers,
      };
    });
  };

  // Handle member data changes
  const handleMemberChange = (index, field, value) => {
    setFormData((prev) => {
      const newMembers = [...prev.members];
      newMembers[index] = {
        ...newMembers[index],
        [field]: value,
      };
      return {
        ...prev,
        members: newMembers,
      };
    });
  };

  // Handle file upload
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf") {
        setFormData((prev) => ({
          ...prev,
          pitchDeck: file,
        }));
        if (errors.pitchDeck) {
          setErrors((prev) => ({
            ...prev,
            pitchDeck: "",
          }));
        }
      } else {
        setErrors((prev) => ({
          ...prev,
          pitchDeck: "Only PDF files are allowed",
        }));
      }
    }
  };

  // Handle form clear
  const handleClearForm = () => {
    setFormData(initialFormData);
    setErrors({});
    setPitchDeckFile(null);
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Team Information validation
    if (!formData.teamName.trim()) newErrors.teamName = "Team name is required";

    // Team Leader validation
    if (!formData.leaderName.trim()) newErrors.leaderName = "Full name is required";
    if (!formData.leaderPhone.trim())
      newErrors.leaderPhone = "Mobile number is required";
    if (!formData.leaderEmail.trim()) newErrors.leaderEmail = "Email is required";
    if (!formData.leaderStudentId.trim())
      newErrors.leaderStudentId = "Student ID is required";
    if (!formData.leaderUniversity.trim())
      newErrors.leaderUniversity = "University/College is required";

    // Members validation
    formData.members.slice(0, memberCount).forEach((member, index) => {
      if (!member.name.trim())
        newErrors[`member${index}Name`] = "Full name is required";
      if (!member.phone.trim())
        newErrors[`member${index}Phone`] = "Mobile number is required";
      if (!member.email.trim())
        newErrors[`member${index}Email`] = "Email is required";
      if (!member.studentId.trim())
        newErrors[`member${index}StudentId`] = "Student ID is required";
      if (!member.university.trim())
        newErrors[`member${index}University`] = "University/College is required";
    });

    // Startup Idea validation
    if (!formData.ideaTitle.trim()) newErrors.ideaTitle = "Idea title is required";
    if (!formData.ideaOverview.trim())
      newErrors.ideaOverview = "Idea overview is required";
    if (formData.ideaOverview.split(/\s+/).length > 400)
      newErrors.ideaOverview = "Idea overview cannot exceed 400 words";
    if (!formData.targetMarket.trim())
      newErrors.targetMarket = "Target market is required";

    // Submission Files validation
    if (!formData.pitchDeck) newErrors.pitchDeck = "Pitch deck is required";
    if (!formData.videoPitchLink.trim())
      newErrors.videoPitchLink = "Video pitch link is required";

    // Payment Info validation
    if (!formData.leaderTransactionId.trim())
      newErrors.leaderTransactionId = "Transaction ID is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  // Replace handleSubmit with:

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const newErrors = {};

    // Validation
    if (!formData.teamName?.trim()) newErrors.teamName = 'Required';
    if (!formData.teamSize) newErrors.teamSize = 'Required';
    if (!formData.leaderName?.trim()) newErrors.leaderName = 'Required';
    if (!formData.leaderPhone?.trim()) newErrors.leaderPhone = 'Required';
    if (!formData.leaderEmail?.trim()) newErrors.leaderEmail = 'Required';
    if (!formData.leaderStudentId?.trim()) newErrors.leaderStudentId = 'Required';
    if (!formData.leaderUniversity?.trim()) newErrors.leaderUniversity = 'Required';

    if (!formData.ideaTitle?.trim()) newErrors.ideaTitle = 'Required';
    if (!formData.ideaOverview?.trim()) newErrors.ideaOverview = 'Required';
    if (!formData.targetMarket?.trim()) newErrors.targetMarket = 'Required';
    if (!formData.videoPitchLink?.trim()) newErrors.videoPitchLink = 'Required';
    if (!formData.leaderTransactionId?.trim()) newErrors.leaderTransactionId = 'Required';

    // Validate team members
    const teamSizeNum = parseInt(formData.teamSize);
    for (let i = 0; i < teamSizeNum - 1; i++) {
      const member = formData.members[i];
      if (!member.name?.trim()) newErrors[`member${i}Name`] = 'Required';
      if (!member.phone?.trim()) newErrors[`member${i}Phone`] = 'Required';
      if (!member.email?.trim()) newErrors[`member${i}Email`] = 'Required';
      if (!member.studentId?.trim()) newErrors[`member${i}StudentId`] = 'Required';
      if (!member.university?.trim()) newErrors[`member${i}University`] = 'Required';

      const txField = `member${i + 2}TransactionId`;
      if (!formData[txField]?.trim()) newErrors[txField] = 'Required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    try {
      const formDataToSend = new FormData();

      formDataToSend.append('team_name', formData.teamName.trim());
      formDataToSend.append('team_size', parseInt(formData.teamSize));

      formDataToSend.append('leader_name', formData.leaderName.trim());
      formDataToSend.append('leader_phone', formData.leaderPhone.trim());
      formDataToSend.append('leader_email', formData.leaderEmail.trim());
      formDataToSend.append('leader_student_id', formData.leaderStudentId.trim());
      formDataToSend.append('leader_university', formData.leaderUniversity.trim());
      formDataToSend.append('leader_department', formData.leaderDepartment?.trim() || '');
      formDataToSend.append('leader_transaction_id', formData.leaderTransactionId.trim());

      formDataToSend.append('idea_title', formData.ideaTitle.trim());
      formDataToSend.append('idea_overview', formData.ideaOverview.trim());
      formDataToSend.append('target_market', formData.targetMarket.trim());
      formDataToSend.append('idea_uniqueness', formData.ideaUnique?.trim() || '');
      formDataToSend.append('video_pitch_link', formData.videoPitchLink.trim());

      // Add team members
      for (let i = 0; i < teamSizeNum - 1; i++) {
        const member = formData.members[i];
        const memberNum = i + 2;
        formDataToSend.append(`member${memberNum}_name`, member.name?.trim() || '');
        formDataToSend.append(`member${memberNum}_phone`, member.phone?.trim() || '');
        formDataToSend.append(`member${memberNum}_email`, member.email?.trim() || '');
        formDataToSend.append(`member${memberNum}_studentId`, member.studentId?.trim() || '');
        formDataToSend.append(`member${memberNum}_university`, member.university?.trim() || '');
        formDataToSend.append(`member${memberNum}_department`, member.department?.trim() || '');
        formDataToSend.append(`member${memberNum}_TransactionId`, formData[`member${memberNum}TransactionId`]?.trim() || '');
      }

      if (formData.pitchDeck) {
        formDataToSend.append('pitch_deck', formData.pitchDeck);
      }

      const API_URL = 'https://aspire-intern-server.thenexgenix.com/api';
      const response = await fetch(
        `${API_URL}/registrations/`,
        { method: 'POST', body: formDataToSend }
      );

      const result = await response.json();

      if (!response.ok) {
        const errorMsg = result.errors
          ? Object.values(result.errors).flat().join(', ')
          : result.error || 'Registration failed';
        throw new Error(errorMsg);
      }

      setSubmitted(true);
      setFormData(initialFormData);
      setPitchDeckFile(null);
      setErrors({});
      
      // Keep loading screen visible for at least 2 seconds
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);

      console.log('✅ Registration successful');

    } catch (err) {
      console.error('❌ Error:', err);
      setErrors({ submit: err.message });
      setIsLoading(false);
    }
  };

  return (
    <>
      {submitted ? (
        <SuccessMessage
          isLoading={isLoading}
          onReset={() => {
            setSubmitted(false);
            setFormData(initialFormData);
            setPitchDeckFile(null);
            setErrors({});
            setIsLoading(false);
          }}
        />
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
      {/* Section 1: Team Information */}
      <Section title="Team Information" description="Enter your team details">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Team Name"
            name="teamName"
            placeholder="e.g., Innovation Warriors"
            required
            value={formData.teamName}
            onChange={handleInputChange}
            error={errors.teamName}
          />

          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Team Size <span className="text-red-500">*</span>
            </label>
            <select
              name="teamSize"
              value={formData.teamSize}
              onChange={handleTeamSizeChange}
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {TEAM_SIZE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Section>

      {/* Section 2: Team Leader Information */}
      <Section
        title="Team Leader Information"
        description="Please provide accurate details of the team leader"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            name="leaderName"
            placeholder="John Doe"
            required
            value={formData.leaderName}
            onChange={handleInputChange}
            error={errors.leaderName}
          />

          <Input
            label="Mobile Number"
            name="leaderPhone"
            type="tel"
            placeholder="+880 1XXXXXXXXX"
            required
            value={formData.leaderPhone}
            onChange={handleInputChange}
            error={errors.leaderPhone}
          />

          <Input
            label="Email"
            name="leaderEmail"
            type="email"
            placeholder="john@example.com"
            required
            value={formData.leaderEmail}
            onChange={handleInputChange}
            error={errors.leaderEmail}
          />

          <Input
            label="Student ID"
            name="leaderStudentId"
            placeholder="12345678"
            required
            value={formData.leaderStudentId}
            onChange={handleInputChange}
            error={errors.leaderStudentId}
          />

          <Input
            label="University / College"
            name="leaderUniversity"
            placeholder="CUET"
            required
            value={formData.leaderUniversity}
            onChange={handleInputChange}
            error={errors.leaderUniversity}
          />

          <Input
            label="Department & Year"
            name="leaderDepartment"
            placeholder="CSE - 4th Year"
            required={false}
            value={formData.leaderDepartment}
            onChange={handleInputChange}
          />
        </div>
      </Section>

      {/* Section 3: Other Team Members */}
      {memberCount > 0 && (
        <Section
          title="Other Team Members"
          description={`Enter details for ${memberCount} team member${memberCount > 1 ? "s" : ""}`}
        >
          <div className="space-y-6">
            {formData.members.slice(0, memberCount).map((member, index) => (
              <div
                key={index}
                className="border-l-4 border-purple-500 pl-4 py-2"
              >
                <h3 className="font-semibold text-gray-900 mb-4">
                  Member {index + 2}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    placeholder="Jane Doe"
                    value={member.name}
                    onChange={(e) =>
                      handleMemberChange(index, "name", e.target.value)
                    }
                    error={errors[`member${index}Name`]}
                  />

                  <Input
                    label="Mobile Number"
                    type="tel"
                    placeholder="+880 1XXXXXXXXX"
                    value={member.phone}
                    onChange={(e) =>
                      handleMemberChange(index, "phone", e.target.value)
                    }
                    error={errors[`member${index}Phone`]}
                  />

                  <Input
                    label="Email"
                    type="email"
                    placeholder="jane@example.com"
                    value={member.email}
                    onChange={(e) =>
                      handleMemberChange(index, "email", e.target.value)
                    }
                    error={errors[`member${index}Email`]}
                  />

                  <Input
                    label="Student ID"
                    placeholder="12345678"
                    value={member.studentId}
                    onChange={(e) =>
                      handleMemberChange(index, "studentId", e.target.value)
                    }
                    error={errors[`member${index}StudentId`]}
                  />

                  <Input
                    label="University / College"
                    placeholder="CUET"
                    value={member.university}
                    onChange={(e) =>
                      handleMemberChange(index, "university", e.target.value)
                    }
                    error={errors[`member${index}University`]}
                    className="md:col-span-2"
                  />

                  <Input
                    label="Department & Year"
                    placeholder="CSE - 4th Year"
                    value={member.department}
                    onChange={(e) =>
                      handleMemberChange(index, "department", e.target.value)
                    }
                    className="md:col-span-2"
                  />
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Section 4: Startup Idea */}
      <Section
        title="Startup Idea"
        description="Tell us about your innovative idea"
      >
        <Input
          label="Idea Title"
          name="ideaTitle"
          placeholder="e.g., AI-Powered Health Monitoring"
          required
          value={formData.ideaTitle}
          onChange={handleInputChange}
          error={errors.ideaTitle}
        />

        <Textarea
          label="Idea Overview"
          name="ideaOverview"
          placeholder="Describe your idea in detail... (max 400 words)"
          required
          maxLength={4000}
          value={formData.ideaOverview}
          onChange={handleInputChange}
          error={errors.ideaOverview}
        />

        <Textarea
          label="Target Market / Customers"
          name="targetMarket"
          placeholder="Who are your target customers? What problem do you solve?"
          required
          value={formData.targetMarket}
          onChange={handleInputChange}
          error={errors.targetMarket}
        />

        <Textarea
          label="Why is your idea unique?"
          name="ideaUnique"
          placeholder="What sets your idea apart from competitors?"
          required={false}
          value={formData.ideaUnique}
          onChange={handleInputChange}
        />
      </Section>

      {/* Section 5: Submission Files */}
      <Section
        title="Submission Files"
        description="Upload your pitch deck and provide video link"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Pitch Deck <span className="text-red-500">*</span>
            <span className="text-xs text-gray-500 font-normal ml-2">(PDF only)</span>
          </label>
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="block w-full px-4 py-2.5 border border-gray-300 rounded-lg cursor-pointer hover:border-purple-500 transition"
          />
          {formData.pitchDeck && (
            <p className="text-sm text-green-600 mt-2">
              ✓ {formData.pitchDeck.name}
            </p>
          )}
          {errors.pitchDeck && (
            <p className="text-sm text-red-500 mt-2">{errors.pitchDeck}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Video Pitch Link <span className="text-red-500">*</span>
          </label>
          <p className="text-xs text-gray-600 mb-3 bg-blue-50 p-3 rounded border border-blue-200">
            Please upload video on YouTube (Unlisted) or Google Drive and paste the link here.
          </p>
          <input
            type="url"
            name="videoPitchLink"
            placeholder="https://youtube.com/watch?v=... or https://drive.google.com/..."
            required
            value={formData.videoPitchLink}
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
          />
          {errors.videoPitchLink && (
            <p className="text-sm text-red-500 mt-2">{errors.videoPitchLink}</p>
          )}
        </div>
      </Section>

      {/* Section 6: Payment Info */}
      <Section
        title="Payment Information"
        description="Complete payment to finalize your registration"
      >
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">bKash Payment Details</h3>
          <p className="text-blue-800 text-sm mb-2">
            <strong>Merchant Number:</strong> 01897015708 (Payment)
          </p>
          <p className="text-blue-800 text-sm">
            <strong>Amount per person:</strong> BDT 650
          </p>
          <p className="text-blue-800 text-xs mt-3">
            Please send the exact amount for all {teamSizeValue} team members (BDT {650 * teamSizeValue})
          </p>
        </div>

        <div className="space-y-4">
          <Input
            label="Team Leader Transaction ID"
            name="leaderTransactionId"
            placeholder="e.g., ABC12345DEF"
            required
            value={formData.leaderTransactionId}
            onChange={handleInputChange}
            error={errors.leaderTransactionId}
          />

          {memberCount >= 1 && (
            <Input
              label="Member 2 Transaction ID"
              name="member2TransactionId"
              placeholder="e.g., ABC12345DEF"
              required={memberCount >= 1}
              value={formData.member2TransactionId}
              onChange={handleInputChange}
              error={errors.member2TransactionId}
            />
          )}

          {memberCount >= 2 && (
            <Input
              label="Member 3 Transaction ID"
              name="member3TransactionId"
              placeholder="e.g., ABC12345DEF"
              required={memberCount >= 2}
              value={formData.member3TransactionId}
              onChange={handleInputChange}
              error={errors.member3TransactionId}
            />
          )}

          {memberCount >= 3 && (
            <Input
              label="Member 4 Transaction ID"
              name="member4TransactionId"
              placeholder="e.g., ABC12345DEF"
              required={memberCount >= 3}
              value={formData.member4TransactionId}
              onChange={handleInputChange}
              error={errors.member4TransactionId}
            />
          )}
          {memberCount >= 4 && (
            <Input
              label="Member 5 Transaction ID"
              name="member5TransactionId"
              placeholder="e.g., ABC12345DEF"
              required={memberCount >= 4}
              value={formData.member5TransactionId}
              onChange={handleInputChange}
              error={errors.member5TransactionId}
            />
          )}
        </div>
      </Section>

      {/* Submit Button */}
      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 cursor-pointer bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200"
        >
          Submit Registration
        </button>
        <button
          type="button"
          onClick={handleClearForm}
          className="px-6 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg transition-colors duration-200"
        >
          Clear
        </button>
      </div>
    </form>
      )}
    </>
  );
}
