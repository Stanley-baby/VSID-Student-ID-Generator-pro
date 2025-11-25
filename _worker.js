export default {
  async fetch(request) {
    const html = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VSID - Student ID Generator</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
    <!-- Import Map for React and Lucide -->
    <script type="importmap">
    {
        "imports": {
            "react": "https://esm.sh/react@18.2.0",
            "react-dom/client": "https://esm.sh/react-dom@18.2.0/client",
            "lucide-react": "https://esm.sh/lucide-react@0.263.1"
        }
    }
    </script>
    <!-- Babel for JSX compilation in browser -->
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        body { font-family: 'Inter', sans-serif; }
        /* Custom scrollbar for tabs */
        .overflow-x-auto::-webkit-scrollbar {
            height: 4px;
        }
        .overflow-x-auto::-webkit-scrollbar-track {
            background: transparent;
        }
        .overflow-x-auto::-webkit-scrollbar-thumb {
            background-color: #e2e8f0;
            border-radius: 20px;
        }
    </style>
</head>
<body>
    <div id="root"></div>

    <script type="text/babel" data-type="module">
        import React, { useState, useEffect } from 'react';
        import { createRoot } from 'react-dom/client';
        import { FileText, Download, Heart, ChevronDown, AlertCircle, Building2, Sparkles, Loader2, Wand2, Upload, Key } from 'lucide-react';

        function App() {
            const [activeTab, setActiveTab] = useState('id-card');
            const [activeSubTab, setActiveSubTab] = useState('design'); // Default to design
            
            // Design Tab State
            const [activeDesignTab, setActiveDesignTab] = useState('back'); // Default to back to show new feature

            // AI Loading State
            const [isGeneratingPersona, setIsGeneratingPersona] = useState(false);
            const [isEnhancingUni, setIsEnhancingUni] = useState(false);
            const [isDownloading, setIsDownloading] = useState(false); // Add downloading state
            
            // API Key State
            const [apiKey, setApiKey] = useState('');

            // Form State
            const [formData, setFormData] = useState({
                fullName: "Emily Johnson",
                studentId: "2023001001",
                faculty: "School of Computer Science",
                degree: "Bachelor",
                enrollmentYear: "2025",
                validityEnd: "2029-11-25",
                universityName: "International University",
                universityWebsite: "www.university.edu",
                universityAddress: "123 University Avenue, Boston, MA 02115",
                universityContact: "(617) 555-1234",
                officialSignature: "S. Davis",
                cardNo: "C74132856"
            });

            // Design Config State
            const [designConfig, setDesignConfig] = useState({
                orientation: 'Landscape',
                cardStyle: 'Modern',
                primaryColor: '#1e40af', // Matches the default blue rgb(30, 64, 175) roughly
                textColor: '#ffffff',
                barcodeType: 'Barcode',
                showTexture: true
            });

            // Media Config State
            const [mediaConfig, setMediaConfig] = useState({
                photo: null,
                logo: null,
                background: null,
                backgroundOpacity: 30
            });

            // Watermark Config State
            const [watermarkConfig, setWatermarkConfig] = useState({
                enabled: true,
                text: "AUTHENTIC",
                color: "#000000",
                size: 14,
                angle: -30,
                opacity: 3
            });

            // Back Config State
            const [backConfig, setBackConfig] = useState({
                enabled: true,
                title: "Student ID Card Information",
                terms: "This card must be carried while on campus. Violation of university policies may result in card revocation.",
                lostInfo: "If found, please return to the University Lost & Found Office or call the number below.",
                accessList: "Library, Cafeteria, Dormitory, Computer Labs, Gym",
                logo: null,
                logoOpacity: 70
            });

            // Load html2canvas - handled via script tag in head now for stability in single file
            // keeping empty useEffect just to match structure logic if needed
            useEffect(() => {
                // Script is already loaded in head
            }, []);

            const handleInputChange = (e) => {
                const { name, value } = e.target;
                setFormData(prev => ({
                ...prev,
                [name]: value
                }));
            };

            const handleDesignChange = (key, value) => {
                setDesignConfig(prev => ({
                ...prev,
                [key]: value
                }));
            };

            const handleMediaUpload = (e, type) => {
                const file = e.target.files[0];
                if (file) {
                const url = URL.createObjectURL(file);
                setMediaConfig(prev => ({
                    ...prev,
                    [type]: url
                }));
                }
            };

            const handleWatermarkChange = (key, value) => {
                setWatermarkConfig(prev => ({
                ...prev,
                [key]: value
                }));
            };

            const handleBackChange = (key, value) => {
                setBackConfig(prev => ({
                ...prev,
                [key]: value
                }));
            };

            const handleBackLogoUpload = (e) => {
                const file = e.target.files[0];
                if (file) {
                const url = URL.createObjectURL(file);
                setBackConfig(prev => ({
                    ...prev,
                    logo: url
                }));
                }
            };

            const downloadCard = async () => {
                setIsDownloading(true);
                const originalElement = document.getElementById('student-card');
                
                if (window.html2canvas && originalElement) {
                try {
                    // 1. Clone the node to manipulate it for screenshot without affecting UI
                    const clone = originalElement.cloneNode(true);
                    
                    // 2. Style the clone to ensure consistency (fix width, transparent background fix)
                    clone.style.width = "600px"; // Fixed width to prevent responsive squashing
                    clone.style.margin = "0";
                    clone.style.padding = "20px"; // Add some padding
                    clone.style.position = "absolute";
                    clone.style.left = "-9999px"; // Move off-screen
                    clone.style.top = "0";
                    clone.style.backgroundColor = "transparent"; // Container transparent
                    
                    // Fix specific children styles in the clone if needed
                    // Force card backgrounds to be white if they rely on Tailwind classes that might be missed
                    const cards = clone.querySelectorAll('.relative.overflow-hidden');
                    cards.forEach(card => {
                        card.style.backgroundColor = "#ffffff";
                        // Ensure overflow hidden is respected
                        card.style.overflow = "hidden"; 
                    });

                    document.body.appendChild(clone);

                    // 3. Wait briefly for images in clone to "load" or render
                    await new Promise(resolve => setTimeout(resolve, 100));

                    const canvas = await window.html2canvas(clone, {
                        backgroundColor: null, // Final image transparent background
                        scale: 2, // 2x Scale is usually enough and faster/more stable than 3x
                        logging: false,
                        useCORS: true,
                        allowTaint: true,
                        scrollX: 0,
                        scrollY: 0,
                        width: 640, // Slightly larger than the styled width to capture padding
                        windowWidth: 1200 // Simulate desktop view
                    });
                    
                    // 4. Download
                    const link = document.createElement('a');
                    link.download = \`Student_ID_\${formData.studentId || 'Card'}.png\`;
                    link.href = canvas.toDataURL('image/png');
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    
                    // 5. Cleanup
                    document.body.removeChild(clone);

                } catch (err) {
                    console.error("Download failed", err);
                    alert("下载生成失败，请检查是否使用了跨域图片。");
                }
                } else {
                alert("下载组件尚未加载完成，请稍后再试。");
                }
                setIsDownloading(false);
            };

            // --- Gemini API Integration ---
            const generateAIPersona = async () => {
                if (!apiKey.trim()) {
                    alert("请先输入 Gemini API Key");
                    return;
                }
                setIsGeneratingPersona(true);
                try {
                    const prompt = \`Generate a realistic, fictional student identity for a university ID card. 
                    Return ONLY a raw JSON object (no markdown formatting, no code blocks) with the following fields:
                    {
                        "fullName": "Student Name",
                        "studentId": "Numeric ID",
                        "faculty": "School/Department Name",
                        "degree": "Bachelor/Master/PhD",
                        "enrollmentYear": "YYYY",
                        "validityEnd": "YYYY-MM-DD",
                        "universityName": "University Name",
                        "universityWebsite": "URL",
                        "universityAddress": "Full Address",
                        "universityContact": "Phone Number",
                        "officialSignature": "Name of Registrar",
                        "cardNo": "Alphanumeric Card Number"
                    }
                    Ensure the data is consistent (e.g., address matches university location).\`;

                    const response = await fetch(\`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=\${apiKey}\`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
                    });
                    
                    const data = await response.json();
                    if (data.error) {
                        throw new Error(data.error.message);
                    }
                    
                    let text = data.candidates[0].content.parts[0].text;
                    // Cleanup markdown if present
                    text = text.replace(/\\\`\\\`\\\`json/g, '').replace(/\\\`\\\`\\\`/g, '').trim();
                    
                    const generatedProfile = JSON.parse(text);
                    setFormData(prev => ({ ...prev, ...generatedProfile }));
                } catch (error) {
                    console.error("Error generating persona:", error);
                    alert("AI 生成失败: " + error.message);
                } finally {
                    setIsGeneratingPersona(false);
                }
            };

            const enhanceUniversityDetails = async () => {
                if (!apiKey.trim()) {
                    alert("请先输入 Gemini API Key");
                    return;
                }
                if (!formData.universityName) {
                    alert("请先填写学校名称");
                    return;
                }
                setIsEnhancingUni(true);
                try {
                    const prompt = \`Based on the university name "\${formData.universityName}", provide realistic details for an ID card.
                    Return ONLY a raw JSON object (no markdown formatting) with these fields:
                    {
                        "universityWebsite": "URL",
                        "universityAddress": "Full Address",
                        "universityContact": "Phone Number",
                        "officialSignature": "Name of Registrar (or plausible name)"
                    }\`;

                    const response = await fetch(\`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=\${apiKey}\`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
                    });

                    const data = await response.json();
                    if (data.error) {
                        throw new Error(data.error.message);
                    }

                    let text = data.candidates[0].content.parts[0].text;
                    text = text.replace(/\\\`\\\`\\\`json/g, '').replace(/\\\`\\\`\\\`/g, '').trim();
                    
                    const details = JSON.parse(text);
                    setFormData(prev => ({ ...prev, ...details }));
                } catch (error) {
                    console.error("Error enhancing university:", error);
                    alert("AI 补全失败: " + error.message);
                } finally {
                    setIsEnhancingUni(false);
                }
            };
            // -----------------------------

            return (
                <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100">
                {/* Header */}
                <header className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-blue-600 to-indigo-700 shadow-md">
                    <div className="container mx-auto flex h-16 items-center justify-between px-4">
                    <div className="flex items-center space-x-2 text-white">
                        <FileText className="h-8 w-8" />
                        <h1 className="text-xl font-bold md:text-2xl">
                        <span className="hidden sm:inline">VSID-</span>
                        <span className="font-extrabold tracking-tight">Student ID Generator</span>
                        </h1>
                    </div>
                    <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-white/20 h-10 px-4 py-2 bg-white/10 text-white hover:bg-white/20">
                        免责声明
                    </button>
                    </div>
                </header>

                {/* Main Content */}
                <div className="container mx-auto px-4 pt-4 pb-8 max-w-6xl">
                    
                    {/* Main Tabs Navigation */}
                    <div className="w-full mb-6">
                    <div className="bg-gray-100 rounded-md p-2 w-full overflow-x-auto">
                        <div className="flex space-x-1 min-w-max">
                        {[
                            { id: 'id-card', label: '学生证' },
                            { id: 'certificate', label: '在读证明' },
                            { id: 'schedule', label: '课程表' },
                            { id: 'admission', label: '录取通知书' },
                            { id: 'transcript', label: '成绩单' }
                        ].map((tab) => (
                            <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={\`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 \${
                                activeTab === tab.id
                                ? 'bg-white text-slate-950 shadow-sm'
                                : 'text-slate-500 hover:text-slate-900'
                            }\`}
                            >
                            {tab.label}
                            </button>
                        ))}
                        </div>
                    </div>
                    </div>

                    {/* Tab Content */}
                    {activeTab === 'id-card' ? (
                    <div className="mt-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        {/* Sub Tabs (Info/Design) */}
                        <div className="bg-gray-100 rounded-md p-2 w-full mb-6 max-w-md">
                        <div className="flex space-x-1">
                            <button
                            onClick={() => setActiveSubTab('info')}
                            className={\`flex-1 inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all \${
                                activeSubTab === 'info' ? 'bg-white shadow-sm text-slate-950' : 'text-slate-500'
                            }\`}
                            >
                            证件信息
                            </button>
                            <button
                            onClick={() => setActiveSubTab('design')}
                            className={\`flex-1 inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all \${
                                activeSubTab === 'design' ? 'bg-white shadow-sm text-slate-950' : 'text-slate-500'
                            }\`}
                            >
                            设计选项
                            </button>
                        </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* LEFT COLUMN: FORM / DESIGN CONTROLS */}
                        <div className="order-2 lg:order-1 space-y-6">
                            
                            {/* INFO TAB CONTENT */}
                            {activeSubTab === 'info' && (
                            <div className="rounded-lg border bg-white text-slate-950 shadow-sm">
                                <div className="flex flex-col space-y-1.5 p-6 border-b flex-row justify-between items-center">
                                <div>
                                    <h3 className="text-2xl font-semibold leading-none tracking-tight">证件信息</h3>
                                    <p className="text-sm text-slate-500 mt-1">输入用于生成预览的个人资料</p>
                                </div>
                                
                                {/* AI Auto-Fill Button */}
                                <button
                                    onClick={generateAIPersona}
                                    disabled={isGeneratingPersona}
                                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md text-xs font-medium bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white hover:opacity-90 h-8 px-3 py-1 disabled:opacity-50 transition-all shadow-sm hover:shadow-md"
                                >
                                    {isGeneratingPersona ? (
                                    <>
                                        <Loader2 className="h-3 w-3 animate-spin" /> Generating...
                                    </>
                                    ) : (
                                    <>
                                        <Sparkles className="h-3 w-3 fill-white" /> AI 自动填充
                                    </>
                                    )}
                                </button>
                                </div>
                                
                                {/* API Key Input Section */}
                                <div className="px-6 pt-4 pb-0">
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                            <Key className="w-4 h-4 text-slate-400" />
                                        </div>
                                        <input 
                                            type="password" 
                                            value={apiKey}
                                            onChange={(e) => setApiKey(e.target.value)}
                                            placeholder="输入 Google Gemini API Key 以启用 AI 功能 (选填)"
                                            className="flex h-9 w-full rounded-md border border-slate-200 bg-slate-50 pl-10 pr-3 py-1 text-sm ring-offset-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                        />
                                    </div>
                                    <p className="text-[10px] text-slate-400 mt-1 ml-1">您的 API Key 仅存储在本地浏览器内存中，用于调用 Google AI 接口。</p>
                                </div>

                                <div className="p-6 space-y-6">
                                
                                {/* Personal Info Group */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                    <label className="text-sm font-medium leading-none">姓名</label>
                                    <input
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleInputChange}
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                        placeholder="输入学生姓名"
                                    />
                                    </div>
                                    <div className="space-y-2">
                                    <label className="text-sm font-medium leading-none">学号</label>
                                    <input
                                        name="studentId"
                                        value={formData.studentId}
                                        onChange={handleInputChange}
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                        placeholder="输入学生学号"
                                    />
                                    </div>
                                    <div className="space-y-2">
                                    <label className="text-sm font-medium leading-none">学院</label>
                                    <input
                                        name="faculty"
                                        value={formData.faculty}
                                        onChange={handleInputChange}
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                        placeholder="输入所属学院"
                                    />
                                    </div>
                                    <div className="space-y-2">
                                    <label className="text-sm font-medium leading-none">学位类型</label>
                                    <div className="relative">
                                        <select
                                        name="degree"
                                        value={formData.degree}
                                        onChange={handleInputChange}
                                        className="flex h-10 w-full appearance-none rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                        >
                                        <option>Bachelor</option>
                                        <option>Master</option>
                                        <option>PhD</option>
                                        <option>Associate</option>
                                        </select>
                                        <ChevronDown className="absolute right-3 top-3 h-4 w-4 opacity-50 pointer-events-none" />
                                    </div>
                                    </div>
                                    <div className="space-y-2">
                                    <label className="text-sm font-medium leading-none">入学年份</label>
                                    <div className="relative">
                                        <select
                                        name="enrollmentYear"
                                        value={formData.enrollmentYear}
                                        onChange={handleInputChange}
                                        className="flex h-10 w-full appearance-none rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                        >
                                        <option>2026</option>
                                        <option>2025</option>
                                        <option>2024</option>
                                        <option>2023</option>
                                        <option>2022</option>
                                        </select>
                                        <ChevronDown className="absolute right-3 top-3 h-4 w-4 opacity-50 pointer-events-none" />
                                    </div>
                                    </div>
                                    <div className="space-y-2">
                                    <label className="text-sm font-medium leading-none">有效期至</label>
                                    <input
                                        name="validityEnd"
                                        value={formData.validityEnd}
                                        onChange={handleInputChange}
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                        placeholder="YYYY-MM-DD"
                                    />
                                    </div>
                                </div>

                                {/* University Info Group */}
                                <div className="pt-6 border-t border-slate-100">
                                    <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-medium">学校信息</h3>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2 md:col-span-2">
                                        <div className="flex justify-between">
                                        <label className="text-sm font-medium leading-none">学校名称</label>
                                        <button 
                                            onClick={enhanceUniversityDetails}
                                            disabled={isEnhancingUni || !formData.universityName}
                                            className="text-xs text-indigo-600 font-medium flex items-center gap-1 hover:text-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isEnhancingUni ? <Loader2 className="h-3 w-3 animate-spin"/> : <Wand2 className="h-3 w-3"/>}
                                            AI 补全信息
                                        </button>
                                        </div>
                                        <input
                                        name="universityName"
                                        value={formData.universityName}
                                        onChange={handleInputChange}
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                        placeholder="e.g. Stanford University"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium leading-none">学校网站</label>
                                        <input
                                        name="universityWebsite"
                                        value={formData.universityWebsite}
                                        onChange={handleInputChange}
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium leading-none">联系方式</label>
                                        <input
                                        name="universityContact"
                                        value={formData.universityContact}
                                        onChange={handleInputChange}
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                        />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-medium leading-none">学校地址</label>
                                        <input
                                        name="universityAddress"
                                        value={formData.universityAddress}
                                        onChange={handleInputChange}
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium leading-none">官方签名</label>
                                        <input
                                        name="officialSignature"
                                        value={formData.officialSignature}
                                        onChange={handleInputChange}
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                        />
                                    </div>
                                    </div>
                                </div>
                                </div>
                            </div>
                            )}

                            {/* DESIGN TAB CONTENT */}
                            {activeSubTab === 'design' && (
                            <div className="rounded-lg border bg-white text-slate-950 shadow-sm w-full">
                                <div className="flex flex-col space-y-1.5 p-6">
                                <div className="text-2xl font-semibold leading-none tracking-tight">设计选项</div>
                                </div>
                                <div className="p-6 pt-0">
                                <div>
                                    {/* Design Sub Tabs */}
                                    <div className="h-10 items-center justify-center rounded-md bg-slate-100 p-1 text-slate-500 grid w-full grid-cols-4">
                                    {['basic', 'media', 'watermark', 'back'].map(tab => (
                                        <button
                                        key={tab}
                                        type="button"
                                        onClick={() => setActiveDesignTab(tab)}
                                        className={\`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 \${
                                            activeDesignTab === tab
                                            ? 'bg-white text-slate-950 shadow-sm'
                                            : 'hover:text-slate-900'
                                        }\`}
                                        >
                                        {tab === 'basic' && '基本设置'}
                                        {tab === 'media' && '媒体设置'}
                                        {tab === 'watermark' && '水印设置'}
                                        {tab === 'back' && '背面设置'}
                                        </button>
                                    ))}
                                    </div>

                                    {/* Basic Settings Panel */}
                                    {activeDesignTab === 'basic' && (
                                    <div className="mt-2 animate-in fade-in slide-in-from-top-1 duration-200">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                            {/* ... (Basic content preserved) ... */}
                                            <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">卡片方向</label>
                                            <div className="relative">
                                                <select 
                                                value={designConfig.orientation}
                                                onChange={(e) => handleDesignChange('orientation', e.target.value)}
                                                className="flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                <option value="Landscape">Landscape (Credit Card Size)</option>
                                                <option value="Portrait">Portrait (Coming Soon)</option>
                                                </select>
                                                <ChevronDown className="absolute right-3 top-3 h-4 w-4 opacity-50 pointer-events-none" />
                                            </div>
                                            <p className="text-sm text-slate-500">选择卡片的显示方向（竖向或横向）</p>
                                            </div>

                                            <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">卡片风格</label>
                                            <div className="relative">
                                                <select 
                                                value={designConfig.cardStyle}
                                                onChange={(e) => handleDesignChange('cardStyle', e.target.value)}
                                                className="flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                <option value="Modern">Modern</option>
                                                <option value="Classic">Classic (Coming Soon)</option>
                                                </select>
                                                <ChevronDown className="absolute right-3 top-3 h-4 w-4 opacity-50 pointer-events-none" />
                                            </div>
                                            <p className="text-sm text-slate-500">选择卡片的视觉风格</p>
                                            </div>

                                            <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">卡片颜色</label>
                                            <div className="flex gap-2">
                                                <input 
                                                type="color" 
                                                value={designConfig.primaryColor}
                                                onChange={(e) => handleDesignChange('primaryColor', e.target.value)}
                                                className="flex rounded-md border border-slate-200 bg-white cursor-pointer w-16 h-10 p-1"
                                                />
                                                <input 
                                                type="text" 
                                                value={designConfig.primaryColor}
                                                onChange={(e) => handleDesignChange('primaryColor', e.target.value)}
                                                className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 flex-1" 
                                                />
                                            </div>
                                            </div>

                                            <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">文字颜色</label>
                                            <div className="flex gap-2">
                                                <input 
                                                type="color" 
                                                value={designConfig.textColor}
                                                onChange={(e) => handleDesignChange('textColor', e.target.value)}
                                                className="flex rounded-md border border-slate-200 bg-white cursor-pointer w-16 h-10 p-1"
                                                />
                                                <input 
                                                type="text" 
                                                value={designConfig.textColor}
                                                onChange={(e) => handleDesignChange('textColor', e.target.value)}
                                                className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 flex-1" 
                                                />
                                            </div>
                                            </div>

                                            <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">验证码类型</label>
                                            <div className="relative">
                                                <select 
                                                value={designConfig.barcodeType}
                                                onChange={(e) => handleDesignChange('barcodeType', e.target.value)}
                                                className="flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                <option value="Barcode">Barcode</option>
                                                <option value="QR">QR Code (Coming Soon)</option>
                                                </select>
                                                <ChevronDown className="absolute right-3 top-3 h-4 w-4 opacity-50 pointer-events-none" />
                                            </div>
                                            <p className="text-sm text-slate-500">选择卡片上显示的验证码类型</p>
                                            </div>

                                            <div className="space-y-2 flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm bg-white">
                                            <div className="space-y-0.5">
                                                <label className="text-sm font-medium leading-none">真实质感效果</label>
                                                <p className="text-sm text-slate-500">启用真实卡片质感效果</p>
                                            </div>
                                            <button
                                                type="button"
                                                role="switch"
                                                aria-checked={designConfig.showTexture}
                                                onClick={() => handleDesignChange('showTexture', !designConfig.showTexture)}
                                                className={\`peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 \${designConfig.showTexture ? 'bg-blue-600' : 'bg-slate-200'}\`}
                                            >
                                                <span 
                                                className={\`pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform \${designConfig.showTexture ? 'translate-x-5' : 'translate-x-0'}\`}
                                                />
                                            </button>
                                            </div>
                                        </div>
                                    </div>
                                    )}

                                    {/* Media Settings Panel */}
                                    {activeDesignTab === 'media' && (
                                    <div className="mt-2 animate-in fade-in slide-in-from-top-1 duration-200">
                                        <div className="grid grid-cols-1 gap-4 mt-4">
                                        {/* ... (Media content preserved) ... */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">上传照片</label>
                                            <div className="grid grid-cols-1 gap-2">
                                            <input 
                                                id="photoUpload" 
                                                accept="image/*" 
                                                type="file" 
                                                className="hidden"
                                                onChange={(e) => handleMediaUpload(e, 'photo')}
                                            />
                                            <div className="flex gap-2">
                                                <div className="w-32 h-40 border rounded overflow-hidden bg-slate-50 flex items-center justify-center">
                                                {mediaConfig.photo ? (
                                                    <img alt="学生照片" className="w-full h-full object-cover" src={mediaConfig.photo} />
                                                ) : (
                                                    <img alt="Placeholder" className="w-full h-full object-cover opacity-50" src="https://placehold.co/120x150/e2e8f0/a0aec0?text=PHOTO" />
                                                )}
                                                </div>
                                                <div className="flex flex-col justify-center">
                                                <label className="text-sm font-medium leading-none cursor-pointer bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded text-center transition-colors shadow-sm" htmlFor="photoUpload">
                                                    选择照片
                                                </label>
                                                <p className="text-sm text-slate-500 mt-2">请上传标准证件照，尺寸最好为3:4</p>
                                                </div>
                                            </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">上传Logo</label>
                                            <div className="grid grid-cols-1 gap-2">
                                            <input 
                                                id="logoUpload" 
                                                accept="image/*" 
                                                type="file" 
                                                className="hidden"
                                                onChange={(e) => handleMediaUpload(e, 'logo')}
                                            />
                                            <div className="flex gap-2">
                                                <div className="w-16 h-16 border rounded overflow-hidden bg-slate-50 flex items-center justify-center">
                                                {mediaConfig.logo ? (
                                                    <img alt="学校Logo" className="w-full h-full object-contain p-1" src={mediaConfig.logo} />
                                                ) : (
                                                    <img alt="Placeholder" className="w-full h-full object-contain p-1 opacity-50" src="https://placehold.co/60x60/e2e8f0/a0aec0?text=LOGO" />
                                                )}
                                                </div>
                                                <div className="flex flex-col justify-center">
                                                <label className="text-sm font-medium leading-none cursor-pointer bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded text-center transition-colors shadow-sm" htmlFor="logoUpload">
                                                    选择Logo
                                                </label>
                                                <p className="text-sm text-slate-500 mt-2">上传学校或组织的Logo</p>
                                                </div>
                                            </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">上传背景图片</label>
                                            <div className="grid grid-cols-1 gap-2">
                                            <input 
                                                id="backgroundUpload" 
                                                accept="image/*" 
                                                type="file" 
                                                className="hidden"
                                                onChange={(e) => handleMediaUpload(e, 'background')}
                                            />
                                            <div className="flex gap-2">
                                                <div className="h-16 w-24 overflow-hidden rounded border bg-slate-50 flex items-center justify-center">
                                                {mediaConfig.background ? (
                                                    <img alt="Background" className="h-full w-full object-cover" src={mediaConfig.background} />
                                                ) : (
                                                    <img alt="Placeholder" className="h-full w-full object-contain opacity-50" src="https://placehold.co/140x90/e2e8f0/a0aec0?text=BG" />
                                                )}
                                                </div>
                                                <div className="flex flex-col justify-center">
                                                <label className="text-sm font-medium leading-none cursor-pointer bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded text-center transition-colors shadow-sm" htmlFor="backgroundUpload">
                                                    选择背景
                                                </label>
                                                <p className="text-sm text-slate-500 mt-2">上传卡片的背景图片</p>
                                                </div>
                                            </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">
                                            背景透明度：{mediaConfig.backgroundOpacity}%
                                            </label>
                                            <div className="flex items-center w-full">
                                                <input 
                                                type="range"
                                                min="0"
                                                max="100"
                                                value={mediaConfig.backgroundOpacity}
                                                onChange={(e) => setMediaConfig(prev => ({ ...prev, backgroundOpacity: e.target.value }))}
                                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                                />
                                            </div>
                                            <p className="text-sm text-slate-500">调整背景图片的透明度</p>
                                        </div>
                                        </div>
                                    </div>
                                    )}
                                    
                                    {/* Watermark Settings Panel */}
                                    {activeDesignTab === 'watermark' && (
                                    <div className="mt-2 animate-in fade-in slide-in-from-top-1 duration-200">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                        {/* ... (Watermark content preserved) ... */}
                                        <div className="space-y-2 col-span-1 md:col-span-2 flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm bg-white">
                                            <div className="space-y-0.5">
                                            <label className="text-sm font-medium leading-none">启用水印</label>
                                            <p className="text-sm text-slate-500">在卡片上显示半透明水印</p>
                                            </div>
                                            <button
                                            type="button"
                                            role="switch"
                                            aria-checked={watermarkConfig.enabled}
                                            onClick={() => handleWatermarkChange('enabled', !watermarkConfig.enabled)}
                                            className={\`peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 \${watermarkConfig.enabled ? 'bg-blue-600' : 'bg-slate-200'}\`}
                                            >
                                            <span 
                                                className={\`pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform \${watermarkConfig.enabled ? 'translate-x-5' : 'translate-x-0'}\`}
                                            />
                                            </button>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">水印文本</label>
                                            <input
                                            value={watermarkConfig.text}
                                            onChange={(e) => handleWatermarkChange('text', e.target.value)}
                                            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                            placeholder="输入水印文本"
                                            />
                                            <p className="text-sm text-slate-500">显示在卡片上的水印文本</p>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">水印颜色</label>
                                            <div className="flex gap-2">
                                            <input 
                                                type="color" 
                                                value={watermarkConfig.color}
                                                onChange={(e) => handleWatermarkChange('color', e.target.value)}
                                                className="flex rounded-md border border-slate-200 bg-white cursor-pointer w-16 h-10 p-1"
                                            />
                                            <input 
                                                type="text" 
                                                value={watermarkConfig.color}
                                                onChange={(e) => handleWatermarkChange('color', e.target.value)}
                                                className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 flex-1" 
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">
                                            水印大小：{watermarkConfig.size}px
                                            </label>
                                            <div className="flex items-center w-full">
                                            <input 
                                                type="range"
                                                min="8"
                                                max="64"
                                                value={watermarkConfig.size}
                                                onChange={(e) => handleWatermarkChange('size', e.target.value)}
                                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                            />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">
                                            水印角度：{watermarkConfig.angle}°
                                            </label>
                                            <div className="flex items-center w-full">
                                            <input 
                                                type="range"
                                                min="-90"
                                                max="90"
                                                value={watermarkConfig.angle}
                                                onChange={(e) => handleWatermarkChange('angle', e.target.value)}
                                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                            />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">
                                            水印透明度：{watermarkConfig.opacity}%
                                            </label>
                                            <div className="flex items-center w-full">
                                            <input 
                                                type="range"
                                                min="1"
                                                max="50"
                                                value={watermarkConfig.opacity}
                                                onChange={(e) => handleWatermarkChange('opacity', e.target.value)}
                                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                            />
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    )}

                                    {/* Back Settings Panel */}
                                    {activeDesignTab === 'back' && (
                                    <div className="mt-2 animate-in fade-in slide-in-from-top-1 duration-200">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                        
                                        {/* Enable Back Switch */}
                                        <div className="space-y-2 col-span-1 md:col-span-2 flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm bg-white">
                                            <div className="space-y-0.5">
                                            <label className="text-sm font-medium leading-none">启用背面</label>
                                            <p className="text-sm text-slate-500">生成卡片的背面信息</p>
                                            </div>
                                            <button
                                            type="button"
                                            role="switch"
                                            aria-checked={backConfig.enabled}
                                            onClick={() => handleBackChange('enabled', !backConfig.enabled)}
                                            className={\`peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 \${backConfig.enabled ? 'bg-blue-600' : 'bg-slate-200'}\`}
                                            >
                                            <span 
                                                className={\`pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform \${backConfig.enabled ? 'translate-x-5' : 'translate-x-0'}\`}
                                            />
                                            </button>
                                        </div>

                                        {/* Back Title */}
                                        <div className="space-y-2 col-span-1 md:col-span-2">
                                            <label className="text-sm font-medium leading-none">背面标题</label>
                                            <input
                                            value={backConfig.title}
                                            onChange={(e) => handleBackChange('title', e.target.value)}
                                            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                            placeholder="输入背面标题"
                                            />
                                        </div>

                                        {/* Terms of Use */}
                                        <div className="space-y-2 col-span-1 md:col-span-2">
                                            <label className="text-sm font-medium leading-none">使用条款</label>
                                            <textarea
                                            value={backConfig.terms}
                                            onChange={(e) => handleBackChange('terms', e.target.value)}
                                            className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                            placeholder="输入使用条款"
                                            rows="3"
                                            />
                                        </div>

                                        {/* Lost Card Info */}
                                        <div className="space-y-2 col-span-1 md:col-span-2">
                                            <label className="text-sm font-medium leading-none">丢失卡片信息</label>
                                            <input
                                            value={backConfig.lostInfo}
                                            onChange={(e) => handleBackChange('lostInfo', e.target.value)}
                                            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                            placeholder="输入丢失卡片的处理信息"
                                            />
                                        </div>

                                        {/* Access List */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">访问权限清单</label>
                                            <input
                                            value={backConfig.accessList}
                                            onChange={(e) => handleBackChange('accessList', e.target.value)}
                                            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base md:text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                            placeholder="输入访问权限（用逗号分隔）"
                                            />
                                        </div>

                                        {/* Back Logo Upload */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">背面Logo</label>
                                            <div className="grid grid-cols-1 gap-2">
                                            <input 
                                                id="backLogoUpload" 
                                                accept="image/*" 
                                                type="file" 
                                                className="hidden"
                                                onChange={handleBackLogoUpload}
                                            />
                                            <div className="flex gap-2">
                                                <div className="w-16 h-16 border rounded overflow-hidden bg-slate-50 flex items-center justify-center">
                                                {backConfig.logo ? (
                                                    <img alt="背面Logo" className="w-full h-full object-contain p-1" src={backConfig.logo} />
                                                ) : (
                                                    <img alt="Placeholder" className="w-full h-full object-contain p-1 opacity-50" src="https://placehold.co/60x60/e2e8f0/a0aec0?text=LOGO" />
                                                )}
                                                </div>
                                                <div className="flex flex-col justify-center">
                                                <label className="text-sm font-medium leading-none cursor-pointer bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded text-center transition-colors shadow-sm" htmlFor="backLogoUpload">
                                                    选择背面Logo
                                                </label>
                                                </div>
                                            </div>
                                            </div>
                                        </div>

                                        {/* Logo Opacity */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium leading-none">
                                            Logo透明度：{backConfig.logoOpacity}%
                                            </label>
                                            <div className="flex items-center w-full">
                                                <input 
                                                type="range"
                                                min="0"
                                                max="100"
                                                value={backConfig.logoOpacity}
                                                onChange={(e) => handleBackChange('logoOpacity', e.target.value)}
                                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                                />
                                            </div>
                                        </div>

                                        </div>
                                    </div>
                                    )}
                                </div>
                                </div>
                            </div>
                            )}
                        </div>

                        {/* RIGHT COLUMN: PREVIEW */}
                        <div className="order-1 lg:order-2">
                        <div className="rounded-lg border bg-white text-slate-950 shadow-sm pt-0 px-6 pb-6">
                            <div className="mt-4 mb-4 flex items-center justify-between">
                            <div className="tracking-tight text-xl font-semibold">学生证预览</div>
                            </div>

                            <div className="flex justify-center p-2">
                            <div id="student-card" className="w-full max-w-md">
                                
                                {/* FRONT CARD */}
                                <div className="w-full mb-6">
                                <div className="relative overflow-hidden rounded-lg shadow-lg" style={{ backgroundColor: 'rgb(255, 255, 255)', aspectRatio: '1.586 / 1', maxWidth: '100%' }}>
                                    
                                    {/* Background Image Layer */}
                                    {mediaConfig.background && (
                                        <div className="absolute inset-0 z-0 bg-blue-50" style={{ 
                                        backgroundImage: \`url(\${mediaConfig.background})\`, 
                                        backgroundSize: 'cover', 
                                        backgroundPosition: 'center center', 
                                        opacity: mediaConfig.backgroundOpacity / 100 
                                        }}></div>
                                    )}
                                    {!mediaConfig.background && (
                                        <div className="absolute inset-0 z-0 bg-blue-50" style={{ backgroundImage: 'url("https://placehold.co/140x90/e2e8f0/a0aec0?text=BG")', backgroundSize: 'cover', backgroundPosition: 'center center', opacity: 0.1 }}></div>
                                    )}
                                    
                                    {/* Pattern Texture Layer */}
                                    {designConfig.showTexture && (
                                    <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
                                        <div className="absolute inset-0" style={{ background: 'repeating-linear-gradient(-45deg, transparent, transparent 20px, rgba(0, 0, 0, 0.03) 20px, rgba(0, 0, 0, 0.03) 40px)' }}></div>
                                    </div>
                                    )}

                                    {/* Dynamic Watermark Layer */}
                                    {watermarkConfig.enabled && (
                                    <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none flex items-center justify-center">
                                        <div 
                                        className="transform text-center whitespace-nowrap" 
                                        style={{ 
                                            color: watermarkConfig.color, 
                                            letterSpacing: '2px', 
                                            width: '100%', 
                                            fontSize: \`\${watermarkConfig.size}rem\`, 
                                            transform: \`rotate(\${watermarkConfig.angle}deg)\`,
                                            opacity: watermarkConfig.opacity / 100
                                        }}
                                        >
                                        {watermarkConfig.text}
                                        </div>
                                    </div>
                                    )}

                                    {/* Content */}
                                    <div className="relative z-10 flex flex-col h-full p-4">
                                    <div className="flex items-center mb-4">
                                        <div className="h-12 w-12 mr-3 flex items-center justify-center">
                                        {mediaConfig.logo ? (
                                            <img src={mediaConfig.logo} alt="Logo" className="h-full w-full object-contain" />
                                        ) : (
                                            <Building2 className="h-full w-full object-contain" style={{ color: designConfig.primaryColor }} />
                                        )}
                                        </div>
                                        <div className="flex-1">
                                        <div className="text-lg font-bold" style={{ color: designConfig.primaryColor }}>{formData.universityName}</div>
                                        </div>
                                        <div className="text-right">
                                        <div className="text-sm font-medium" style={{ color: designConfig.primaryColor }}>Student ID</div>
                                        </div>
                                    </div>
                                    
                                    <div className="flex-1 flex">
                                        <div className="w-[55%] flex flex-col justify-between">
                                        <div>
                                            <div className="text-xl font-bold mb-1 truncate">{formData.fullName}</div>
                                            <div className="text-sm text-gray-600 mb-1 truncate">{formData.faculty}</div>
                                            <div className="text-sm text-gray-600 mb-3">{formData.degree}</div>
                                            <div className="mt-2 mb-1">
                                            <div className="flex items-end">
                                                <div className="relative inline-block pb-0 w-[120px]">
                                                <div className="border-b border-gray-400 absolute bottom-0 left-0 right-0"></div>
                                                <div className="font-serif text-gray-800 pb-[1px] px-1 italic transform -rotate-[2deg]" style={{ transform: 'rotate(-2deg)' }}>
                                                    {formData.officialSignature}
                                                </div>
                                                </div>
                                                <span className="text-[9px] text-gray-400 ml-1 pb-[2px] whitespace-nowrap">Registrar's Office</span>
                                            </div>
                                            </div>
                                        </div>
                                        
                                        <div className="flex flex-col justify-end pb-[1px]">
                                            <div className="font-mono text-sm mb-1" style={{ color: '#dc2626' }}>{formData.studentId}</div>
                                            <div className="inline-block" style={{ lineHeight: 0 }}>
                                            {/* Barcode SVG */}
                                            <svg className="h-[24px]" width="135px" height="24px" x="0px" y="0px" viewBox="0 0 135 24" xmlns="http://www.w3.org/2000/svg" version="1.1" style={{ transform: 'translate(0,0)' }}>
                                                <rect x="0" y="0" width="135" height="24" style={{ fill: 'transparent' }}></rect>
                                                <g transform="translate(0, 0)" style={{ fill: '#000' }}>
                                                <rect x="0" y="0" width="3" height="24"></rect>
                                                <rect x="4.5" y="0" width="1.5" height="24"></rect>
                                                <rect x="9" y="0" width="4.5" height="24"></rect>
                                                <rect x="16.5" y="0" width="3" height="24"></rect>
                                                <rect x="22.5" y="0" width="1.5" height="24"></rect>
                                                <rect x="27" y="0" width="4.5" height="24"></rect>
                                                <rect x="33" y="0" width="4.5" height="24"></rect>
                                                <rect x="39" y="0" width="3" height="24"></rect>
                                                <rect x="43.5" y="0" width="4.5" height="24"></rect>
                                                <rect x="49.5" y="0" width="3" height="24"></rect>
                                                <rect x="54" y="0" width="3" height="24"></rect>
                                                <rect x="60" y="0" width="3" height="24"></rect>
                                                <rect x="66" y="0" width="3" height="24"></rect>
                                                <rect x="72" y="0" width="1.5" height="24"></rect>
                                                <rect x="78" y="0" width="1.5" height="24"></rect>
                                                <rect x="82.5" y="0" width="3" height="24"></rect>
                                                <rect x="88.5" y="0" width="3" height="24"></rect>
                                                <rect x="93" y="0" width="3" height="24"></rect>
                                                <rect x="99" y="0" width="3" height="24"></rect>
                                                <rect x="105" y="0" width="1.5" height="24"></rect>
                                                <rect x="111" y="0" width="1.5" height="24"></rect>
                                                <rect x="115.5" y="0" width="3" height="24"></rect>
                                                <rect x="123" y="0" width="4.5" height="24"></rect>
                                                <rect x="129" y="0" width="1.5" height="24"></rect>
                                                <rect x="132" y="0" width="3" height="24"></rect>
                                                </g>
                                            </svg>
                                            </div>
                                        </div>
                                        </div>
                                        
                                        <div className="w-[45%] flex flex-col items-end justify-between">
                                        {/* Updated Photo Placeholder */}
                                        <div className="h-[6.5rem] w-[5.5rem] overflow-hidden rounded border bg-slate-50 shadow-sm relative">
                                            {mediaConfig.photo ? (
                                                <img src={mediaConfig.photo} alt="Student" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-slate-200">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                                </div>
                                            )}
                                        </div>
                                        <div className="text-right flex flex-col justify-end">
                                            <div className="text-sm text-gray-500 mb-0.5">Enrolled: {formData.enrollmentYear}</div>
                                            <div className="text-sm text-gray-500 mb-0.5">Expiry: {formData.validityEnd}</div>
                                            <div className="text-sm text-gray-500">Card No. {formData.cardNo}</div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                                </div>

                                {/* BACK CARD */}
                                {backConfig.enabled && (
                                <div className="w-full mt-4">
                                    <div className="relative overflow-hidden rounded-lg shadow-lg" style={{ backgroundColor: 'rgb(255, 255, 255)', aspectRatio: '1.586 / 1', maxWidth: '100%' }}>
                                        {/* Background Image Layer */}
                                        {mediaConfig.background && (
                                            <div className="absolute inset-0 z-0 bg-blue-50" style={{ 
                                            backgroundImage: \`url(\${mediaConfig.background})\`, 
                                            backgroundSize: 'cover', 
                                            backgroundPosition: 'center center', 
                                            opacity: mediaConfig.backgroundOpacity / 100 
                                            }}></div>
                                        )}
                                        {!mediaConfig.background && (
                                            <div className="absolute inset-0 z-0 bg-blue-50" style={{ backgroundImage: 'url("https://placehold.co/140x90/e2e8f0/a0aec0?text=BG")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.1 }}></div>
                                        )}
                                        
                                        {/* Pattern Texture Layer */}
                                        {designConfig.showTexture && (
                                        <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
                                            <div className="absolute inset-0" style={{ background: 'repeating-linear-gradient(-45deg, transparent, transparent 20px, rgba(0, 0, 0, 0.03) 20px, rgba(0, 0, 0, 0.03) 40px)' }}></div>
                                        </div>
                                        )}
                                        
                                        {/* Dynamic Watermark Layer (Also on Back) */}
                                        {watermarkConfig.enabled && (
                                            <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none flex items-center justify-center">
                                            <div 
                                                className="transform text-center whitespace-nowrap" 
                                                style={{ 
                                                color: watermarkConfig.color, 
                                                letterSpacing: '2px', 
                                                width: '100%', 
                                                fontSize: \`\${watermarkConfig.size}rem\`, 
                                                transform: \`rotate(\${watermarkConfig.angle}deg)\`,
                                                opacity: watermarkConfig.opacity / 100
                                                }}
                                            >
                                                {watermarkConfig.text}
                                            </div>
                                            </div>
                                        )}
                                        
                                        <div className="relative z-10 h-full p-4">
                                        <div className="flex items-center justify-between mb-3 border-b border-gray-200 pb-2">
                                            <div className="flex items-center">
                                            <div className="text-base font-bold text-gray-800">{backConfig.title || formData.universityName}</div>
                                            </div>
                                            <div className="relative h-12 w-12 flex items-center justify-center bg-white/50 rounded-full border border-slate-100">
                                                {backConfig.logo ? (
                                                    <img 
                                                    src={backConfig.logo} 
                                                    alt="Back Logo" 
                                                    className="h-full w-full object-contain rounded-full" 
                                                    style={{ opacity: backConfig.logoOpacity / 100 }}
                                                    />
                                                ) : (
                                                    <div className="text-xs font-bold text-slate-300">SEAL</div>
                                                )}
                                            </div>
                                        </div>
                                        
                                        <div className="flex text-sm">
                                            <div className="w-[60%] pr-3">
                                            <div className="mb-2">
                                                <div className="font-semibold text-xs mb-1 text-gray-700">TERMS OF USE</div>
                                                <p className="text-xs text-gray-600 leading-tight">{backConfig.terms}</p>
                                            </div>
                                            <div className="mb-2">
                                                <div className="font-semibold text-xs mb-1 text-gray-700">LOST CARD</div>
                                                <p className="text-xs text-gray-600 leading-tight">{backConfig.lostInfo}</p>
                                            </div>
                                            </div>
                                            
                                            <div className="w-[40%]">
                                            <div className="mb-2">
                                                <div className="font-semibold text-xs mb-1 text-gray-700">ACCESS PRIVILEGES</div>
                                                <p className="text-xs text-gray-600 leading-tight">{backConfig.accessList}</p>
                                            </div>
                                            <div className="mb-2">
                                                <div className="font-semibold text-xs mb-1 text-gray-700">EMERGENCY CONTACT</div>
                                                <p className="text-xs text-gray-600 leading-tight">(617) 555-4321</p>
                                            </div>
                                            <div>
                                                <div className="font-semibold text-xs mb-1 text-gray-700">CONTACT INFO</div>
                                                <p className="text-xs text-gray-600 leading-tight mb-1">{formData.universityAddress}</p>
                                                <p className="text-xs text-gray-600 leading-tight">{formData.universityWebsite}</p>
                                            </div>
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                </div>
                                )}

                            </div>
                            </div>
                            
                            {/* Buttons */}
                            <div className="mt-6 px-2">
                            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                <button 
                                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border border-slate-200 bg-white hover:bg-slate-50 hover:text-slate-900 h-10 px-4 py-2 w-full text-slate-700"
                                    type="button"
                                >
                                    超高清 (推荐)
                                </button>
                                </div>
                                <button 
                                onClick={downloadCard}
                                disabled={isDownloading}
                                className="justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                {isDownloading ? (
                                    <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    下载中...
                                    </>
                                ) : (
                                    <>
                                    <Download className="h-4 w-4" />
                                    下载学生证
                                    </>
                                )}
                                </button>
                            </div>
                            </div>
                        </div>
                        </div>
                        </div>
                    </div>
                    ) : (
                    <div className="flex flex-col items-center justify-center min-h-[400px] bg-white rounded-lg border border-dashed border-slate-200 p-8 text-center animate-in fade-in zoom-in-95 duration-300">
                        <div className="bg-blue-50 p-4 rounded-full mb-4">
                        <AlertCircle className="h-8 w-8 text-blue-500" />
                        </div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">
                        {['id-card', 'certificate', 'schedule', 'admission', 'transcript'].find(t => t === activeTab)?.toUpperCase() || 'Feature'} 开发中
                        </h3>
                        <p className="text-slate-500 max-w-sm">
                        目前仅"学生证"生成器可用。其他文档类型的模板正在制作中，敬请期待。
                        </p>
                        <button 
                        onClick={() => setActiveTab('id-card')}
                        className="mt-6 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-md hover:bg-slate-50 text-sm font-medium transition-colors"
                        >
                        返回学生证
                        </button>
                    </div>
                    )}
                </div>

                {/* Footer */}
                <footer className="w-full border-t border-slate-200 bg-slate-50 py-8 mt-auto">
                    <div className="container mx-auto px-4">
                    <div className="text-center space-y-2">
                        <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} Virtual Student ID Generator. 保留所有权利.
                        </p>
                        <p className="flex items-center justify-center text-sm text-slate-500">
                        Made with <Heart className="mx-1 h-3 w-3 text-red-500 fill-red-500" /> by Creator
                        </p>
                    </div>
                    </div>
                </footer>
                </div>
            );
        }

        const root = createRoot(document.getElementById('root'));
        root.render(<App />);
    </script>
</body>
</html>
    `;

    return new Response(html, {
      headers: {
        "content-type": "text/html;charset=UTF-8",
      },
    });
  },
};