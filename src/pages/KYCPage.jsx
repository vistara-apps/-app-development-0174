import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { Progress } from '../components/Progress'
import { 
  Shield, 
  User, 
  FileText, 
  Camera, 
  CheckCircle,
  Upload,
  AlertTriangle
} from 'lucide-react'

export function KYCPage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      nationality: '',
      address: '',
      city: '',
      postalCode: '',
      country: ''
    },
    documents: {
      idType: '',
      idNumber: '',
      idFront: null,
      idBack: null,
      proofOfAddress: null
    },
    verification: {
      selfie: null,
      videoComplete: false
    }
  })

  const steps = [
    {
      title: 'Personal Information',
      description: 'Provide your basic personal details',
      icon: User,
      component: PersonalInfoStep
    },
    {
      title: 'Document Upload',
      description: 'Upload required identification documents',
      icon: FileText,
      component: DocumentStep
    },
    {
      title: 'Identity Verification',
      description: 'Complete selfie and video verification',
      icon: Camera,
      component: VerificationStep
    },
    {
      title: 'Review & Submit',
      description: 'Review your information and submit for approval',
      icon: CheckCircle,
      component: ReviewStep
    }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    // Handle KYC submission
    alert('KYC application submitted successfully!')
    navigate('/dashboard')
  }

  const updateFormData = (section, data) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }))
  }

  const CurrentStepComponent = steps[currentStep].component

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            KYC Verification
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Complete your identity verification to participate in token sales and comply with regulatory requirements.
          </p>
        </div>

        {/* Progress Steps */}
        <Card className="mb-8">
          <div className="mb-6">
            <Progress 
              value={currentStep + 1} 
              max={steps.length} 
              showLabel 
              className="mb-4"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`flex flex-col items-center text-center p-4 rounded-lg transition-colors ${
                  index === currentStep ? 'bg-primary/10' : 
                  index < currentStep ? 'bg-green-50' : 'bg-gray-50'
                }`}
              >
                <div className="mb-3">
                  {index < currentStep ? (
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  ) : (
                    <step.icon className={`h-8 w-8 ${
                      index === currentStep ? 'text-primary' : 'text-gray-400'
                    }`} />
                  )}
                </div>
                <h3 className="text-sm font-medium text-gray-900 mb-1">
                  {step.title}
                </h3>
                <p className="text-xs text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Step Content */}
        <Card>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Step {currentStep + 1}: {steps[currentStep].title}
            </h2>
            <p className="text-muted">
              {steps[currentStep].description}
            </p>
          </div>

          <CurrentStepComponent 
            formData={formData}
            updateFormData={updateFormData}
          />

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            
            {currentStep === steps.length - 1 ? (
              <Button
                variant="primary"
                onClick={handleSubmit}
                className="flex items-center"
              >
                <Shield className="mr-2 h-4 w-4" />
                Submit for Review
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={handleNext}
              >
                Next
              </Button>
            )}
          </div>
        </Card>

        {/* Security Notice */}
        <Card className="mt-8 bg-blue-50 border-blue-200">
          <div className="flex items-start space-x-3">
            <Shield className="h-6 w-6 text-blue-600 mt-1" />
            <div>
              <h3 className="text-lg font-medium text-blue-900 mb-2">
                Data Security & Privacy
              </h3>
              <div className="text-sm text-blue-800 space-y-2">
                <p>• All personal information is encrypted and stored securely</p>
                <p>• We comply with GDPR and other privacy regulations</p>
                <p>• Your data is only used for verification purposes</p>
                <p>• Documents are processed by certified KYC providers</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

function PersonalInfoStep({ formData, updateFormData }) {
  const handleChange = (field, value) => {
    updateFormData('personalInfo', { [field]: value })
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="First Name"
          value={formData.personalInfo.firstName}
          onChange={(e) => handleChange('firstName', e.target.value)}
          placeholder="Enter your first name"
        />
        <Input
          label="Last Name"
          value={formData.personalInfo.lastName}
          onChange={(e) => handleChange('lastName', e.target.value)}
          placeholder="Enter your last name"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Date of Birth"
          type="date"
          value={formData.personalInfo.dateOfBirth}
          onChange={(e) => handleChange('dateOfBirth', e.target.value)}
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nationality
          </label>
          <select
            value={formData.personalInfo.nationality}
            onChange={(e) => handleChange('nationality', e.target.value)}
            className="input"
          >
            <option value="">Select nationality</option>
            <option value="US">United States</option>
            <option value="CA">Canada</option>
            <option value="UK">United Kingdom</option>
            <option value="DE">Germany</option>
            <option value="FR">France</option>
            <option value="AU">Australia</option>
            <option value="JP">Japan</option>
            <option value="SG">Singapore</option>
          </select>
        </div>
      </div>
      
      <Input
        label="Address"
        value={formData.personalInfo.address}
        onChange={(e) => handleChange('address', e.target.value)}
        placeholder="Enter your full address"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Input
          label="City"
          value={formData.personalInfo.city}
          onChange={(e) => handleChange('city', e.target.value)}
          placeholder="Enter your city"
        />
        <Input
          label="Postal Code"
          value={formData.personalInfo.postalCode}
          onChange={(e) => handleChange('postalCode', e.target.value)}
          placeholder="Enter postal code"
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Country
          </label>
          <select
            value={formData.personalInfo.country}
            onChange={(e) => handleChange('country', e.target.value)}
            className="input"
          >
            <option value="">Select country</option>
            <option value="US">United States</option>
            <option value="CA">Canada</option>
            <option value="UK">United Kingdom</option>
            <option value="DE">Germany</option>
            <option value="FR">France</option>
            <option value="AU">Australia</option>
            <option value="JP">Japan</option>
            <option value="SG">Singapore</option>
          </select>
        </div>
      </div>
    </div>
  )
}

function DocumentStep({ formData, updateFormData }) {
  const handleFileUpload = (field, file) => {
    updateFormData('documents', { [field]: file })
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ID Document Type
        </label>
        <select
          value={formData.documents.idType}
          onChange={(e) => updateFormData('documents', { idType: e.target.value })}
          className="input"
        >
          <option value="">Select document type</option>
          <option value="passport">Passport</option>
          <option value="drivers_license">Driver's License</option>
          <option value="national_id">National ID Card</option>
        </select>
      </div>
      
      <Input
        label="ID Document Number"
        value={formData.documents.idNumber}
        onChange={(e) => updateFormData('documents', { idNumber: e.target.value })}
        placeholder="Enter your ID number"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FileUpload
          label="ID Document Front"
          accept="image/*"
          onChange={(file) => handleFileUpload('idFront', file)}
          file={formData.documents.idFront}
        />
        
        <FileUpload
          label="ID Document Back"
          accept="image/*"
          onChange={(file) => handleFileUpload('idBack', file)}
          file={formData.documents.idBack}
          note="Not required for passport"
        />
      </div>
      
      <FileUpload
        label="Proof of Address"
        accept="image/*,.pdf"
        onChange={(file) => handleFileUpload('proofOfAddress', file)}
        file={formData.documents.proofOfAddress}
        note="Bank statement, utility bill, or government letter (max 3 months old)"
      />
      
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex items-start space-x-2">
          <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
          <div className="text-sm text-yellow-800">
            <p className="font-medium mb-1">Document Requirements:</p>
            <ul className="space-y-1">
              <li>• Documents must be clear and all text must be readable</li>
              <li>• Photos should be well-lit with no glare or shadows</li>
              <li>• Documents must be valid and not expired</li>
              <li>• File size should not exceed 10MB per document</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function VerificationStep({ formData, updateFormData }) {
  const [cameraActive, setCameraActive] = useState(false)
  const [videoRecording, setVideoRecording] = useState(false)

  const handleSelfieCapture = () => {
    setCameraActive(true)
    // Simulate selfie capture
    setTimeout(() => {
      updateFormData('verification', { selfie: 'captured' })
      setCameraActive(false)
    }, 3000)
  }

  const handleVideoVerification = () => {
    setVideoRecording(true)
    // Simulate video recording
    setTimeout(() => {
      updateFormData('verification', { videoComplete: true })
      setVideoRecording(false)
    }, 5000)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <Camera className="h-16 w-16 text-primary mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Identity Verification
        </h3>
        <p className="text-muted">
          Complete the selfie and video verification to confirm your identity
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 text-center">
          <Camera className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h4 className="font-medium text-gray-900 mb-2">Selfie Verification</h4>
          <p className="text-sm text-muted mb-4">
            Take a clear selfie holding your ID document
          </p>
          
          {formData.verification.selfie ? (
            <div className="flex items-center justify-center text-green-600">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span className="text-sm font-medium">Selfie Captured</span>
            </div>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={handleSelfieCapture}
              disabled={cameraActive}
            >
              {cameraActive ? 'Capturing...' : 'Take Selfie'}
            </Button>
          )}
        </Card>
        
        <Card className="p-6 text-center">
          <FileText className="h-12 w-12 text-purple-600 mx-auto mb-4" />
          <h4 className="font-medium text-gray-900 mb-2">Video Verification</h4>
          <p className="text-sm text-muted mb-4">
            Record a short video saying your name and date of birth
          </p>
          
          {formData.verification.videoComplete ? (
            <div className="flex items-center justify-center text-green-600">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span className="text-sm font-medium">Video Recorded</span>
            </div>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={handleVideoVerification}
              disabled={videoRecording}
            >
              {videoRecording ? 'Recording...' : 'Record Video'}
            </Button>
          )}
        </Card>
      </div>
      
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start space-x-2">
          <Camera className="h-5 w-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">Verification Tips:</p>
            <ul className="space-y-1">
              <li>• Ensure good lighting for clear visibility</li>
              <li>• Hold your ID document clearly visible next to your face</li>
              <li>• Speak clearly when recording your video</li>
              <li>• Make sure your face is fully visible in the frame</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function ReviewStep({ formData }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Review Your Information
        </h3>
        <p className="text-muted mb-6">
          Please review all the information you've provided before submitting your KYC application.
        </p>
      </div>
      
      <div className="space-y-6">
        <Card className="bg-gray-50">
          <h4 className="font-medium text-gray-900 mb-4">Personal Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted">Name:</span>
              <p className="font-medium">{formData.personalInfo.firstName} {formData.personalInfo.lastName}</p>
            </div>
            <div>
              <span className="text-muted">Date of Birth:</span>
              <p className="font-medium">{formData.personalInfo.dateOfBirth}</p>
            </div>
            <div>
              <span className="text-muted">Nationality:</span>
              <p className="font-medium">{formData.personalInfo.nationality}</p>
            </div>
            <div>
              <span className="text-muted">Country:</span>
              <p className="font-medium">{formData.personalInfo.country}</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-gray-50">
          <h4 className="font-medium text-gray-900 mb-4">Documents</h4>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">ID Type:</span>
              <span className="font-medium">{formData.documents.idType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">ID Front:</span>
              <span className="text-green-600 flex items-center">
                <CheckCircle className="h-4 w-4 mr-1" />
                Uploaded
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Proof of Address:</span>
              <span className="text-green-600 flex items-center">
                <CheckCircle className="h-4 w-4 mr-1" />
                Uploaded
              </span>
            </div>
          </div>
        </Card>
        
        <Card className="bg-gray-50">
          <h4 className="font-medium text-gray-900 mb-4">Verification</h4>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Selfie:</span>
              <span className="text-green-600 flex items-center">
                <CheckCircle className="h-4 w-4 mr-1" />
                Completed
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Video Verification:</span>
              <span className="text-green-600 flex items-center">
                <CheckCircle className="h-4 w-4 mr-1" />
                Completed
              </span>
            </div>
          </div>
        </Card>
      </div>
      
      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
        <div className="flex items-start space-x-2">
          <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
          <div className="text-sm text-green-800">
            <p className="font-medium mb-1">Ready for Submission</p>
            <p>
              Your KYC application is complete and ready for review. 
              Our verification team will process your application within 24-48 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function FileUpload({ label, accept, onChange, file, note }) {
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      onChange(selectedFile)
    }
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
        <input
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
          id={`file-${label}`}
        />
        <label 
          htmlFor={`file-${label}`}
          className="cursor-pointer"
        >
          {file ? (
            <div className="text-green-600">
              <CheckCircle className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm font-medium">File uploaded</p>
              <p className="text-xs">{file.name || 'Document uploaded'}</p>
            </div>
          ) : (
            <div className="text-gray-500">
              <Upload className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm font-medium">Click to upload</p>
              <p className="text-xs">PNG, JPG up to 10MB</p>
            </div>
          )}
        </label>
      </div>
      {note && (
        <p className="text-xs text-muted mt-1">{note}</p>
      )}
    </div>
  )
}