export default function WalletRecharge() {
    return (
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">شارژ کیف پول تومان</h2>
        <div className="space-y-4">
          <input
            type="number"
            placeholder="مبلغ مورد نظر"
            className="w-full p-2 border border-gray-300 rounded"
          />
          <div className="flex gap-4">
            <button className="bg-green-500 text-white px-4 py-2 rounded">واریز</button>
            <button className="bg-red-500 text-white px-4 py-2 rounded">برداشت</button>
          </div>
        </div>
      </div>
    )
  }
  



  
  function OnboardingTour({ onComplete }: { onComplete: () => void }) {
    const [currentSlide, setCurrentSlide] = useState(0);
    
    const slides = [
      {
        id: 1,
        title: "تعیین شخصیت سرمایه‌گذاری",
        subtitle: "شخصیت مالی خود را بهتر بشناسید",
        description: "با پاسخ به سوالات کوتاه، پروفایل سرمایه‌گذاری شخصی‌شده خود را دریافت کنید"
      },
      {
        id: 2,
        title: "مدیریت درآمد و هزینه‌ها",
        subtitle: "هوشمندانه مدیریت کنید",
        description: "جریان مالی خود را زیر نظر بگیرید و بهترین تصمیمات سرمایه‌گذاری را بگیرید"
      },
      {
        id: 3,
        title: "تعیین اهداف مالی",
        subtitle: "به آرزوهای مالی خود برسید",
        description: "اهداف مالی خود را مشخص کنید و مسیر دستیابی به آنها را برنامه‌ریزی کنید"
      },
      {
        id: 4,
        title: "سبد سرمایه‌گذاری شخصی‌شده",
        subtitle: "سرمایه‌گذاری هوشمند",
        description: "سبد سرمایه‌گذاری متناسب با شخصیت و اهداف مالی خود را دریافت کنید"
      }
    ];
  
    const goToNextSlide = () => {
      if (currentSlide < slides.length - 1) {
        setCurrentSlide(prev => prev + 1);
      } else {
        onComplete();
      }
    };
  
    const goToPrevSlide = () => {
      if (currentSlide > 0) {
        setCurrentSlide(prev => prev - 1);
      }
    };
  
    const currentSlideData = slides[currentSlide];
  
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col">
        {/* Header */}
        <div className="w-full bg-white border-b border-gray-200 py-4 px-6">
          <div className="flex justify-between items-center max-w-6xl mx-auto">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">i-w</span>
              </div>
              <span className="text-xl font-bold text-gray-900">ایران ولث</span>
            </div>
            
            <button
              onClick={onComplete}
              className="text-gray-500 hover:text-gray-700 font-medium text-sm"
            >
              رد کردن
            </button>
          </div>
        </div>
  
        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <div className="max-w-4xl w-full flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Right Side - Text Content */}
            <div className="flex-1 text-right space-y-8">
              <motion.div
                key={`text-${currentSlide}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
                    {currentSlideData.title}
                  </h1>
                  <p className="text-xl text-gray-600 mt-4 leading-relaxed">
                    {currentSlideData.description}
                  </p>
                </div>
  
                {/* Progress and Navigation */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 space-x-reverse">
                    {slides.map((_, index) => (
                      <div
                        key={index}
                        className={`h-1 rounded-full transition-all duration-300 ${
                          index === currentSlide 
                            ? 'bg-blue-600 w-12' 
                            : index < currentSlide 
                              ? 'bg-green-500 w-8'
                              : 'bg-gray-300 w-8'
                        }`}
                      />
                    ))}
                  </div>
  
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <button
                      onClick={goToPrevSlide}
                      disabled={currentSlide === 0}
                      className={`px-6 py-3 rounded-lg font-medium border transition-all ${
                        currentSlide === 0
                          ? 'text-gray-400 border-gray-300 cursor-not-allowed'
                          : 'text-gray-700 border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                      }`}
                    >
                      قبلی
                    </button>
  
                    <button
                      onClick={goToNextSlide}
                      className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 space-x-reverse"
                    >
                      <span>{currentSlide === slides.length - 1 ? 'شروع کنید' : 'بعدی'}</span>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
  
            {/* Left Side - Image */}
            <div className="flex-1 flex justify-center">
              <motion.div
                key={`image-${currentSlide}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="w-80 h-80 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl flex items-center justify-center p-8">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-white text-2xl font-bold">{currentSlideData.id}</span>
                    </div>
                    <p className="text-gray-500 text-sm">{currentSlideData.subtitle}</p>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-yellow-400 rounded-full opacity-20"></div>
                <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-blue-400 rounded-full opacity-20"></div>
              </motion.div>
            </div>
          </div>
        </div>
  
        {/* Footer */}
        <div className="w-full bg-gray-50 border-t border-gray-200 py-4 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-500 text-sm">
              با ایران ولث، سرمایه‌گذاری هوشمند را تجربه کنید
            </p>
          </div>
        </div>
      </div>
    );
  }
  // -----------------------------
  // بخش پنجم: کامپوننت UserFinancialPath
  // -----------------------------
  function UserFinancialPath({ onBack }) {
    const [currentStep, setCurrentStep] = useState(1);
    const [answers, setAnswers] = useState(Array(7).fill(-1));
    const [userData, setUserData] = useState({});
    const [showPortfolio, setShowPortfolio] = useState(false);
    const [showOnboarding, setShowOnboarding] = useState(false);
  
    useEffect(() => {
      // نمایش Onboarding هنگام لود کامپوننت
      setShowOnboarding(true);
    }, []);
  
    const handleCompleteOnboarding = () => {
      setShowOnboarding(false);
    };
  
    const { riskCategory, riskLabel } = useMemo(() => {
      if (answers.every(a => a === -1)) {
        return {
          riskCategory: "کم‌ریسک",
          riskLabel: "⚖ متعادل/کم‌ریسک: ترکیب احتیاط و استفاده از فرصت‌ها",
        };
      }
  
      const riskScore = answers.reduce((s, v) => s + (v >= 0 ? v + 1 : 0), 0);
      
      if (riskScore <= 2) {
        return {
          riskCategory: "محافظه‌کار",
          riskLabel: "📉 محافظه‌کار: امنیت مالی اولویت اصلی شماست"
        };
      } else if (riskScore > 4) {
        return {
          riskCategory: "تهاجمی", 
          riskLabel: "🚀 تهاجمی: به دنبال رشد سریع حتی با ریسک بالا"
        };
      } else {
        return {
          riskCategory: "متعادل",
          riskLabel: "⚖ متعادل: ترکیب احتیاط و استفاده از فرصت‌ها"
        };
      }
    }, [answers]);
  
    const handleStepClick = (step) => {
      if (step <= currentStep) {
        setCurrentStep(step);
        setShowPortfolio(false);
      }
    };
  
    const handleQuestionnaireComplete = (completedAnswers) => {
      setAnswers(completedAnswers);
      setCurrentStep(2);
    };
  
    const handleIncomeExpensesComplete = (data) => {
      setUserData(prev => ({ ...prev, ...data }));
      setCurrentStep(3);
    };
  
    const handleInvestmentGoalComplete = (data) => {
      setUserData(prev => ({ ...prev, ...data }));
      setCurrentStep(4);
    };
  
    const handleContinueToPortfolio = () => {
      setShowPortfolio(true);
    };
  
    const handleBackToQuestionnaire = () => {
      setShowPortfolio(false);
    };
  
    const renderStepContent = () => {
      if (showPortfolio) {
        return (
          <div className="space-y-6">
            <button
              onClick={handleBackToQuestionnaire}
              className="flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4"
            >
              <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              بازگشت به نتایج پرسشنامه
            </button>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
              <h2 className="text-2xl font-black text-gray-900 mb-8">🎯 پورتفولیوهای پیشنهادی برای شما</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {suggestedPortfolios
                  .filter(p => p.riskLevel.toLowerCase() === riskCategory.toLowerCase())
                  .map(portfolio => (
                    <div key={portfolio.id} className="border border-gray-200 rounded-xl p-6">
                      <div className={`bg-gradient-to-br ${portfolio.gradient} text-white p-4 rounded-lg mb-6`}>
                        <h3 className="font-bold text-lg">{portfolio.name}</h3>
                        <div className="text-sm opacity-90 mt-1">{portfolio.description}</div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">بازده مورد انتظار:</span>
                          <span className="font-bold text-green-600">+{portfolio.expectedReturn}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">حداقل سرمایه:</span>
                          <span className="font-bold">{formatCurrency(portfolio.minInvestment)}</span>
                        </div>
                        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                          مشاهده جزئیات
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        );
      }
  
      switch (currentStep) {
        case 1:
          return <RiskAssessmentQuestionnaire onComplete={handleQuestionnaireComplete} />;
        case 2:
          return (
            <IncomeExpensesWithValidation 
              onNext={handleIncomeExpensesComplete}
              onDataUpdate={(data) => setUserData(prev => ({ ...prev, ...data }))}
            />
          );
        case 3:
          return (
            <InvestmentGoalWithPrices 
              onNext={handleInvestmentGoalComplete}
              onDataUpdate={(data) => setUserData(prev => ({ ...prev, ...data }))}
              previousData={userData}
            />
          );
        case 4:
          return (
            <QuestionnaireCompletion 
              riskCategory={riskCategory}
              riskLabel={riskLabel}
              onContinue={handleContinueToPortfolio}
            />
          );
        default:
          return null;
      }
    };
  
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="space-y-6 sm:space-y-8"
      >
        {/* نمایش OnboardingTour */}
        {showOnboarding && (
          <OnboardingTour onComplete={handleCompleteOnboarding} />
        )}
  
        <button
          onClick={onBack}
          className="flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4"
        >
          <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          بازگشت به داشبورد
        </button>
  
        <ProfileCompletionSteps 
          currentStep={currentStep} 
          onStepClick={handleStepClick}
        />
  
        {renderStepContent()}
      </motion.div>
    );
  }