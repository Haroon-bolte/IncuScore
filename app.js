// Application Data and State Management
class NBCFDCApp {
    constructor() {
        this.currentView = 'dashboard';
        this.currentStep = 1;
        this.formData = {};
        this.charts = {};
        
        // Sample data from the provided JSON
        this.sampleData = {
            beneficiaries: [
                {
                    id: 1,
                    name: "Rajesh Kumar",
                    aadhar: "1234****5678",
                    age: 35,
                    state: "Uttar Pradesh",
                    businessType: "Tailoring Shop",
                    previousLoans: 2,
                    totalBorrowed: 175000,
                    repaymentScore: 85,
                    electricityUsage: 450,
                    mobileRecharges: 12,
                    monthlyIncome: 25000,
                    riskBand: "Low Risk-High Need",
                    creditScore: 742,
                    approvalStatus: "Pre-Approved"
                },
                {
                    id: 2,
                    name: "Sunita Devi",
                    aadhar: "9876****4321",
                    age: 42,
                    state: "Bihar",
                    businessType: "Grocery Store",
                    previousLoans: 1,
                    totalBorrowed: 50000,
                    repaymentScore: 92,
                    electricityUsage: 280,
                    mobileRecharges: 8,
                    monthlyIncome: 18000,
                    riskBand: "Low Risk-High Need",
                    creditScore: 768,
                    approvalStatus: "Pre-Approved"
                },
                {
                    id: 3,
                    name: "Mohammed Ali",
                    aadhar: "5555****7777",
                    age: 28,
                    state: "West Bengal",
                    businessType: "Auto Repair",
                    previousLoans: 3,
                    totalBorrowed: 300000,
                    repaymentScore: 65,
                    electricityUsage: 620,
                    mobileRecharges: 15,
                    monthlyIncome: 35000,
                    riskBand: "High Risk-Low Need",
                    creditScore: 598,
                    approvalStatus: "Manual Review"
                },
                {
                    id: 4,
                    name: "Priya Sharma",
                    aadhar: "7777****3333",
                    age: 31,
                    state: "Rajasthan",
                    businessType: "Beauty Parlor",
                    previousLoans: 1,
                    totalBorrowed: 80000,
                    repaymentScore: 88,
                    electricityUsage: 350,
                    mobileRecharges: 10,
                    monthlyIncome: 22000,
                    riskBand: "Low Risk-High Need",
                    creditScore: 734,
                    approvalStatus: "Pre-Approved"
                },
                {
                    id: 5,
                    name: "Amit Singh",
                    aadhar: "2222****8888",
                    age: 45,
                    state: "Madhya Pradesh",
                    businessType: "Tea Stall",
                    previousLoans: 2,
                    totalBorrowed: 120000,
                    repaymentScore: 75,
                    electricityUsage: 200,
                    mobileRecharges: 6,
                    monthlyIncome: 15000,
                    riskBand: "Low Risk-Low Need",
                    creditScore: 654,
                    approvalStatus: "Manual Review"
                }
            ],
            systemMetrics: {
                totalBeneficiaries: 68743,
                loansApproved: 47892,
                totalDisbursed: "13797 crores",
                defaultRate: 8.2,
                averageScore: 645,
                processingTimeReduction: 67
            },
            riskBands: [
                {
                    name: "Low Risk-High Need",
                    color: "#22c55e",
                    description: "Excellent repayment history with genuine income need",
                    loanTerms: "Up to Rs 25 lakh at 4% interest",
                    processingTime: "Same day approval"
                },
                {
                    name: "Low Risk-Low Need", 
                    color: "#eab308",
                    description: "Good repayment but higher income level",
                    loanTerms: "Up to Rs 15 lakh at 5% interest",
                    processingTime: "24-48 hours"
                },
                {
                    name: "High Risk-High Need",
                    color: "#f97316", 
                    description: "Poor repayment but genuine need",
                    loanTerms: "Up to Rs 5 lakh at 7% interest with guarantor",
                    processingTime: "Manual review required"
                },
                {
                    name: "High Risk-Low Need",
                    color: "#ef4444",
                    description: "Poor repayment and sufficient income",
                    loanTerms: "Not eligible for concessional lending",
                    processingTime: "Application rejected"
                }
            ]
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeDashboard();
        this.setupFileUploads();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn, [data-view]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.target.getAttribute('data-view');
                if (view) this.switchView(view);
            });
        });

        // Assessment form navigation
        document.getElementById('nextStep').addEventListener('click', () => this.nextStep());
        document.getElementById('prevStep').addEventListener('click', () => this.prevStep());
        document.getElementById('submitAssessment').addEventListener('click', (e) => {
            e.preventDefault();
            this.submitAssessment();
        });

        // Modal close buttons
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.target.closest('.modal').classList.add('hidden');
            });
        });

        // Click outside modal to close
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.add('hidden');
                }
            });
        });

        // Loan form submission
        document.getElementById('loanForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitLoanApplication(e);
        });
    }

    switchView(viewName) {
        // Hide all views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });

        // Show selected view
        document.getElementById(viewName).classList.add('active');

        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${viewName}"]`).classList.add('active');

        this.currentView = viewName;

        // Initialize view-specific content
        switch(viewName) {
            case 'dashboard':
                this.initializeDashboard();
                break;
            case 'lending':
                this.initializeDigitalLending();
                break;
            case 'analytics':
                this.initializeAnalytics();
                break;
        }
    }

    initializeDashboard() {
        this.updateMetrics();
        this.createDashboardCharts();
        this.populateRecentActivity();
    }

    updateMetrics() {
        const metrics = this.sampleData.systemMetrics;
        document.getElementById('totalBeneficiaries').textContent = metrics.totalBeneficiaries.toLocaleString();
        document.getElementById('loansApproved').textContent = metrics.loansApproved.toLocaleString();
        document.getElementById('totalDisbursed').textContent = `₹${metrics.totalDisbursed}`;
        document.getElementById('defaultRate').textContent = `${metrics.defaultRate}%`;
    }

    createDashboardCharts() {
        // Risk Band Distribution Chart
        const riskCtx = document.getElementById('riskBandChart').getContext('2d');
        this.charts.riskBand = new Chart(riskCtx, {
            type: 'doughnut',
            data: {
                labels: ['Low Risk-High Need', 'Low Risk-Low Need', 'High Risk-High Need', 'High Risk-Low Need'],
                datasets: [{
                    data: [45, 25, 20, 10],
                    backgroundColor: ['#22c55e', '#eab308', '#f97316', '#ef4444'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });

        // Approval Trend Chart
        const approvalCtx = document.getElementById('approvalTrendChart').getContext('2d');
        this.charts.approvalTrend = new Chart(approvalCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
                datasets: [{
                    label: 'Approvals',
                    data: [3200, 3800, 4100, 3900, 4300, 4600, 4200, 4800, 5100],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    populateRecentActivity() {
        const activities = [
            {
                icon: '✅',
                iconClass: 'success',
                text: 'Rajesh Kumar - Loan approved for ₹2,50,000',
                time: '2 hours ago'
            },
            {
                icon: '📊',
                iconClass: 'review',
                text: 'Mohammed Ali - Credit score updated to 598',
                time: '4 hours ago'
            },
            {
                icon: '✅',
                iconClass: 'success',
                text: 'Sunita Devi - Loan disbursed ₹1,50,000',
                time: '6 hours ago'
            },
            {
                icon: '📋',
                iconClass: 'review',
                text: 'Priya Sharma - Application under review',
                time: '1 day ago'
            }
        ];

        const activityList = document.getElementById('activityList');
        activityList.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon ${activity.iconClass}">${activity.icon}</div>
                <div class="activity-content">
                    <p>${activity.text}</p>
                    <div class="activity-time">${activity.time}</div>
                </div>
            </div>
        `).join('');
    }

    // Assessment Form Methods
    nextStep() {
        if (this.validateCurrentStep()) {
            if (this.currentStep < 4) {
                this.saveCurrentStepData();
                this.currentStep++;
                this.updateFormStep();
                
                if (this.currentStep === 4) {
                    this.calculateCreditScore();
                }
            }
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateFormStep();
        }
    }

    updateFormStep() {
        // Update progress steps
        document.querySelectorAll('.progress-step').forEach((step, index) => {
            step.classList.remove('active', 'completed');
            if (index + 1 < this.currentStep) {
                step.classList.add('completed');
            } else if (index + 1 === this.currentStep) {
                step.classList.add('active');
            }
        });

        // Update form steps
        document.querySelectorAll('.form-step').forEach((step, index) => {
            step.classList.remove('active');
            if (index + 1 === this.currentStep) {
                step.classList.add('active');
            }
        });

        // Update navigation buttons
        const prevBtn = document.getElementById('prevStep');
        const nextBtn = document.getElementById('nextStep');
        const submitBtn = document.getElementById('submitAssessment');

        prevBtn.style.display = this.currentStep > 1 ? 'inline-flex' : 'none';
        nextBtn.style.display = this.currentStep < 4 ? 'inline-flex' : 'none';
        submitBtn.style.display = this.currentStep === 4 ? 'inline-flex' : 'none';
    }

    validateCurrentStep() {
        const currentStepElement = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        const requiredFields = currentStepElement.querySelectorAll('[required]');
        
        for (let field of requiredFields) {
            if (!field.value.trim()) {
                field.focus();
                this.showError(`Please fill in ${field.previousElementSibling.textContent.replace('*', '')}`);
                return false;
            }
        }
        return true;
    }

    saveCurrentStepData() {
        const currentStepElement = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        const inputs = currentStepElement.querySelectorAll('input, select');
        
        inputs.forEach(input => {
            this.formData[input.name] = input.value;
        });
    }

    calculateCreditScore() {
        this.saveCurrentStepData();
        
        // Credit scoring algorithm
        let repaymentScore = this.calculateRepaymentScore();
        let consumptionScore = this.calculateConsumptionScore();
        let incomeScore = this.calculateIncomeScore();
        
        // Weighted composite score
        let compositeScore = Math.round(
            (repaymentScore * 0.4) + 
            (consumptionScore * 0.35) + 
            (incomeScore * 0.25)
        );

        // Determine risk band
        let riskBand = this.determineRiskBand(compositeScore, this.formData.monthlyIncome);

        this.displayScoreResults({
            compositeScore,
            repaymentScore,
            consumptionScore,
            incomeScore,
            riskBand
        });
    }

    calculateRepaymentScore() {
        const history = this.formData.repaymentHistory;
        const previousLoans = parseInt(this.formData.previousLoans) || 0;
        
        let score = 300; // Base score
        
        switch(history) {
            case 'excellent': score += 400; break;
            case 'good': score += 300; break;
            case 'average': score += 200; break;
            case 'poor': score += 50; break;
            case 'new': score += 250; break;
            default: score += 200;
        }
        
        // Bonus for loan history
        score += Math.min(previousLoans * 20, 100);
        
        return Math.min(score, 850);
    }

    calculateConsumptionScore() {
        const electricity = parseInt(this.formData.electricityUsage) || 0;
        const mobile = parseInt(this.formData.mobileRecharges) || 0;
        const income = parseInt(this.formData.monthlyIncome) || 0;
        
        let score = 300;
        
        // Electricity usage patterns
        const electricityRatio = electricity / (income / 1000);
        if (electricityRatio < 20) score += 200; // Low usage relative to income
        else if (electricityRatio < 40) score += 150;
        else if (electricityRatio < 60) score += 100;
        else score += 50;
        
        // Mobile recharge patterns
        const mobileRatio = (mobile * 100) / income;
        if (mobileRatio < 1) score += 150; // Conservative spending
        else if (mobileRatio < 2) score += 100;
        else if (mobileRatio < 3) score += 50;
        
        return Math.min(score, 850);
    }

    calculateIncomeScore() {
        const income = parseInt(this.formData.monthlyIncome) || 0;
        const businessVintage = parseInt(this.formData.businessVintage) || 0;
        
        let score = 300;
        
        // Income stability scoring (reverse for need assessment)
        if (income < 20000) score += 300; // High need
        else if (income < 35000) score += 200;
        else if (income < 50000) score += 100;
        else score += 50; // Lower need
        
        // Business vintage bonus
        score += Math.min(businessVintage * 15, 100);
        
        return Math.min(score, 850);
    }

    determineRiskBand(score, income) {
        const isGoodRepayment = score >= 650;
        const isHighNeed = income < 30000;
        
        if (isGoodRepayment && isHighNeed) return "Low Risk-High Need";
        if (isGoodRepayment && !isHighNeed) return "Low Risk-Low Need";
        if (!isGoodRepayment && isHighNeed) return "High Risk-High Need";
        return "High Risk-Low Need";
    }

    displayScoreResults(results) {
        const riskBandClass = results.riskBand.toLowerCase().replace(/[^a-z]/g, '-');
        
        document.getElementById('scoreResults').innerHTML = `
            <div class="score-display">
                <div class="score-number">${results.compositeScore}</div>
                <div class="score-label">Composite Credit Score</div>
            </div>
            
            <div class="risk-band ${riskBandClass}">
                🎯 ${results.riskBand}
            </div>
            
            <div class="score-breakdown">
                <h4>Score Breakdown</h4>
                <div class="breakdown-item">
                    <span class="breakdown-label">Repayment Behavior (40%)</span>
                    <span class="breakdown-value">${results.repaymentScore}</span>
                </div>
                <div class="breakdown-item">
                    <span class="breakdown-label">Consumption Pattern (35%)</span>
                    <span class="breakdown-value">${results.consumptionScore}</span>
                </div>
                <div class="breakdown-item">
                    <span class="breakdown-label">Income Assessment (25%)</span>
                    <span class="breakdown-value">${results.incomeScore}</span>
                </div>
            </div>
            
            <button class="btn btn--secondary" onclick="app.showScoreDetail('${JSON.stringify(results).replace(/"/g, '&quot;')}')">
                View Detailed Analysis
            </button>
        `;
    }

    showScoreDetail(resultsJson) {
        const results = JSON.parse(resultsJson.replace(/&quot;/g, '"'));
        const modal = document.getElementById('scoreDetailModal');
        
        document.getElementById('scoreDetailContent').innerHTML = `
            <div class="feature-importance">
                <h4>Feature Importance Analysis</h4>
                <div class="feature-item">
                    <span class="feature-label">Repayment History</span>
                    <div class="feature-bar">
                        <div class="feature-bar-fill" style="width: ${(results.repaymentScore / 850) * 100}%"></div>
                    </div>
                    <span class="feature-value">${results.repaymentScore}</span>
                </div>
                <div class="feature-item">
                    <span class="feature-label">Electricity Usage Pattern</span>
                    <div class="feature-bar">
                        <div class="feature-bar-fill" style="width: ${(results.consumptionScore / 850) * 100}%"></div>
                    </div>
                    <span class="feature-value">${results.consumptionScore}</span>
                </div>
                <div class="feature-item">
                    <span class="feature-label">Income Level Assessment</span>
                    <div class="feature-bar">
                        <div class="feature-bar-fill" style="width: ${(results.incomeScore / 850) * 100}%"></div>
                    </div>
                    <span class="feature-value">${results.incomeScore}</span>
                </div>
            </div>
            
            <div class="explanation">
                <h4>Decision Explanation</h4>
                <p><strong>Risk Classification:</strong> ${results.riskBand}</p>
                <p>This beneficiary has been classified based on:</p>
                <ul>
                    <li><strong>Repayment Behavior:</strong> ${this.getRepaymentExplanation(results.repaymentScore)}</li>
                    <li><strong>Consumption Pattern:</strong> ${this.getConsumptionExplanation(results.consumptionScore)}</li>
                    <li><strong>Income Assessment:</strong> ${this.getIncomeExplanation(results.incomeScore)}</li>
                </ul>
            </div>
        `;
        
        modal.classList.remove('hidden');
    }

    getRepaymentExplanation(score) {
        if (score >= 700) return "Excellent repayment history with no delays";
        if (score >= 600) return "Good repayment history with minimal delays";
        if (score >= 500) return "Average repayment history with some delays";
        return "Poor repayment history requiring additional security";
    }

    getConsumptionExplanation(score) {
        if (score >= 600) return "Conservative consumption pattern indicating financial discipline";
        if (score >= 500) return "Moderate consumption pattern aligned with income";
        return "High consumption pattern relative to declared income";
    }

    getIncomeExplanation(score) {
        if (score >= 600) return "Low income indicating high need for concessional lending";
        if (score >= 500) return "Moderate income with reasonable need for support";
        return "Higher income suggesting lower priority for concessional lending";
    }

    submitAssessment() {
        // Add new beneficiary to data
        const newBeneficiary = {
            id: this.sampleData.beneficiaries.length + 1,
            name: this.formData.name,
            aadhar: `${this.formData.aadhar.slice(0,4)}****${this.formData.aadhar.slice(-4)}`,
            age: parseInt(this.formData.age),
            state: this.formData.state,
            businessType: this.formData.businessType,
            previousLoans: parseInt(this.formData.previousLoans) || 0,
            totalBorrowed: parseInt(this.formData.totalBorrowed) || 0,
            monthlyIncome: parseInt(this.formData.monthlyIncome),
            electricityUsage: parseInt(this.formData.electricityUsage) || 0,
            mobileRecharges: parseInt(this.formData.mobileRecharges) || 0
        };

        // Calculate scores for new beneficiary
        let repaymentScore = this.calculateRepaymentScore();
        let consumptionScore = this.calculateConsumptionScore();
        let incomeScore = this.calculateIncomeScore();
        let compositeScore = Math.round((repaymentScore * 0.4) + (consumptionScore * 0.35) + (incomeScore * 0.25));
        
        newBeneficiary.repaymentScore = repaymentScore;
        newBeneficiary.creditScore = compositeScore;
        newBeneficiary.riskBand = this.determineRiskBand(compositeScore, newBeneficiary.monthlyIncome);
        newBeneficiary.approvalStatus = compositeScore >= 650 ? "Pre-Approved" : "Manual Review";

        this.sampleData.beneficiaries.push(newBeneficiary);

        // Show success message and reset form
        this.showSuccess("Assessment completed successfully! Beneficiary added to system.");
        this.resetAssessmentForm();
        this.switchView('dashboard');
    }

    resetAssessmentForm() {
        this.currentStep = 1;
        this.formData = {};
        document.getElementById('assessmentForm').reset();
        this.updateFormStep();
    }

    // Digital Lending Methods
    initializeDigitalLending() {
        const prequalifiedBeneficiaries = this.sampleData.beneficiaries.filter(b => 
            b.approvalStatus === "Pre-Approved" && b.creditScore >= 650
        );

        const prequalifiedList = document.getElementById('prequalifiedList');
        prequalifiedList.innerHTML = prequalifiedBeneficiaries.map(beneficiary => `
            <div class="beneficiary-item" onclick="app.selectBeneficiaryForLoan(${beneficiary.id})">
                <div class="beneficiary-header">
                    <span class="beneficiary-name">${beneficiary.name}</span>
                    <span class="beneficiary-score">${beneficiary.creditScore}</span>
                </div>
                <div class="beneficiary-details">
                    <div class="detail-item">
                        <span class="detail-label">State</span>
                        <span class="detail-value">${beneficiary.state}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Business</span>
                        <span class="detail-value">${beneficiary.businessType}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Income</span>
                        <span class="detail-value">₹${beneficiary.monthlyIncome.toLocaleString()}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Risk Band</span>
                        <span class="detail-value">${beneficiary.riskBand}</span>
                    </div>
                </div>
                <div class="status-badge pre-approved">Pre-Approved</div>
            </div>
        `).join('');
    }

    selectBeneficiaryForLoan(beneficiaryId) {
        const beneficiary = this.sampleData.beneficiaries.find(b => b.id === beneficiaryId);
        const maxEligible = this.calculateMaxEligibleAmount(beneficiary);

        document.getElementById('applicantInfo').innerHTML = `
            <h4>${beneficiary.name}</h4>
            <div class="applicant-details">
                <p><strong>Credit Score:</strong> ${beneficiary.creditScore}</p>
                <p><strong>Risk Band:</strong> ${beneficiary.riskBand}</p>
                <p><strong>Monthly Income:</strong> ₹${beneficiary.monthlyIncome.toLocaleString()}</p>
                <p><strong>Business:</strong> ${beneficiary.businessType}</p>
            </div>
        `;

        document.getElementById('maxEligible').textContent = `₹${maxEligible.toLocaleString()}`;
        document.getElementById('requestedAmount').max = maxEligible;

        const riskBandInfo = this.sampleData.riskBands.find(rb => rb.name === beneficiary.riskBand);
        document.getElementById('loanTerms').innerHTML = `
            <h4>Loan Terms</h4>
            <p><strong>Eligible Amount:</strong> ${riskBandInfo.loanTerms}</p>
            <p><strong>Processing Time:</strong> ${riskBandInfo.processingTime}</p>
            <p><strong>Description:</strong> ${riskBandInfo.description}</p>
        `;

        document.getElementById('loanApplication').style.display = 'block';
        document.getElementById('loanApplication').dataset.beneficiaryId = beneficiaryId;
    }

    calculateMaxEligibleAmount(beneficiary) {
        const monthlyIncome = beneficiary.monthlyIncome;
        const creditScore = beneficiary.creditScore;
        
        // Base calculation: 15x monthly income
        let eligible = monthlyIncome * 15;
        
        // Adjust based on credit score
        if (creditScore >= 750) eligible *= 1.5;
        else if (creditScore >= 700) eligible *= 1.3;
        else if (creditScore >= 650) eligible *= 1.1;
        
        // Risk band caps
        switch(beneficiary.riskBand) {
            case "Low Risk-High Need": return Math.min(eligible, 2500000);
            case "Low Risk-Low Need": return Math.min(eligible, 1500000);
            case "High Risk-High Need": return Math.min(eligible, 500000);
            default: return 0;
        }
    }

    submitLoanApplication(event) {
        const formData = new FormData(event.target);
        const amount = parseInt(formData.get('amount'));
        const purpose = formData.get('purpose');
        const beneficiaryId = parseInt(document.getElementById('loanApplication').dataset.beneficiaryId);
        const beneficiary = this.sampleData.beneficiaries.find(b => b.id === beneficiaryId);

        // Simulate loan processing
        document.getElementById('loanApprovalContent').innerHTML = `
            <div class="success-message">
                <h4>🎉 Loan Application Approved!</h4>
                <p><strong>Beneficiary:</strong> ${beneficiary.name}</p>
                <p><strong>Approved Amount:</strong> ₹${amount.toLocaleString()}</p>
                <p><strong>Purpose:</strong> ${purpose.replace('-', ' ').toUpperCase()}</p>
                <p><strong>Interest Rate:</strong> 4% per annum</p>
                <p><strong>Processing Time:</strong> Same day approval</p>
                <p><strong>Application ID:</strong> NBCFDC${Date.now()}</p>
                
                <div style="margin-top: 20px;">
                    <p><em>Funds will be disbursed within 24 hours to the registered bank account.</em></p>
                </div>
            </div>
        `;

        document.getElementById('loanApprovalModal').classList.remove('hidden');
        document.getElementById('loanApplication').style.display = 'none';
        event.target.reset();
    }

    // Analytics Methods
    initializeAnalytics() {
        this.createAnalyticsCharts();
        this.populateBeneficiaryTable();
    }

    createAnalyticsCharts() {
        // Portfolio Health Chart
        const portfolioCtx = document.getElementById('portfolioHealthChart').getContext('2d');
        this.charts.portfolioHealth = new Chart(portfolioCtx, {
            type: 'bar',
            data: {
                labels: ['Approved', 'Pending', 'Rejected', 'Disbursed'],
                datasets: [{
                    data: [15420, 3250, 1890, 12380],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });

        // Score Distribution Chart
        const scoreCtx = document.getElementById('scoreDistributionChart').getContext('2d');
        this.charts.scoreDistribution = new Chart(scoreCtx, {
            type: 'line',
            data: {
                labels: ['300-400', '400-500', '500-600', '600-700', '700-800', '800+'],
                datasets: [{
                    label: 'Beneficiaries',
                    data: [2340, 5670, 12450, 18920, 8760, 3210],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });

        // Business Type Chart
        const businessCtx = document.getElementById('businessTypeChart').getContext('2d');
        this.charts.businessType = new Chart(businessCtx, {
            type: 'doughnut',
            data: {
                labels: ['Tailoring', 'Grocery', 'Auto Repair', 'Beauty Parlor', 'Tea Stall', 'Others'],
                datasets: [{
                    data: [18, 22, 15, 12, 8, 25],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        // State Distribution Chart
        const stateCtx = document.getElementById('stateDistributionChart').getContext('2d');
        this.charts.stateDistribution = new Chart(stateCtx, {
            type: 'bar',
            data: {
                labels: ['UP', 'Bihar', 'WB', 'MP', 'Rajasthan', 'Others'],
                datasets: [{
                    data: [12450, 8920, 7650, 6780, 5890, 27053],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    populateBeneficiaryTable() {
        const tableBody = document.getElementById('beneficiaryTableBody');
        tableBody.innerHTML = this.sampleData.beneficiaries.map(beneficiary => `
            <tr>
                <td>${beneficiary.name}</td>
                <td>${beneficiary.state}</td>
                <td>${beneficiary.businessType}</td>
                <td>${beneficiary.creditScore}</td>
                <td><span class="status-badge ${beneficiary.riskBand.toLowerCase().replace(/[^a-z]/g, '-')}">${beneficiary.riskBand}</span></td>
                <td><span class="status-badge ${beneficiary.approvalStatus.toLowerCase().replace(' ', '-')}">${beneficiary.approvalStatus}</span></td>
                <td>
                    <button class="btn btn--sm btn--outline" onclick="app.viewBeneficiaryDetails(${beneficiary.id})">
                        View Details
                    </button>
                </td>
            </tr>
        `).join('');
    }

    viewBeneficiaryDetails(beneficiaryId) {
        const beneficiary = this.sampleData.beneficiaries.find(b => b.id === beneficiaryId);
        // For now, just show an alert - in a real app, this would open a detailed view
        alert(`Beneficiary Details:\nName: ${beneficiary.name}\nCredit Score: ${beneficiary.creditScore}\nRisk Band: ${beneficiary.riskBand}`);
    }

    // File Upload Setup
    setupFileUploads() {
        document.querySelectorAll('.file-upload-area').forEach(area => {
            const input = area.querySelector('input[type="file"]');
            
            area.addEventListener('click', () => input.click());
            
            area.addEventListener('dragover', (e) => {
                e.preventDefault();
                area.classList.add('drag-over');
            });
            
            area.addEventListener('dragleave', () => {
                area.classList.remove('drag-over');
            });
            
            area.addEventListener('drop', (e) => {
                e.preventDefault();
                area.classList.remove('drag-over');
                const files = e.dataTransfer.files;
                this.handleFileUpload(files, area);
            });
            
            input.addEventListener('change', (e) => {
                this.handleFileUpload(e.target.files, area);
            });
        });
    }

    handleFileUpload(files, area) {
        const fileType = area.dataset.fileType;
        const fileList = Array.from(files);
        
        area.innerHTML = `
            <p>✅ ${fileList.length} file(s) uploaded</p>
            <small>${fileList.map(f => f.name).join(', ')}</small>
        `;
        
        // In a real application, you would upload these files to a server
        console.log(`Uploaded ${fileList.length} ${fileType} files:`, fileList);
    }

    // Utility Methods
    showSuccess(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.textContent = message;
        
        document.body.appendChild(successDiv);
        
        setTimeout(() => {
            successDiv.remove();
        }, 3000);
    }

    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            errorDiv.remove();
        }, 3000);
    }
}

// Initialize the application
const app = new NBCFDCApp();