import { useState } from 'react';
import Head from 'next/head';

const businessIdeas = [
  { id: 1, category: "E-commerce", idea: "Dropshipping Store", description: "Sell products without holding inventory by partnering with suppliers who ship directly to customers." },
  { id: 2, category: "E-commerce", idea: "Print-on-Demand Business", description: "Create custom designs for t-shirts, mugs, and other products that are printed when ordered." },
  { id: 3, category: "E-commerce", idea: "Handmade Crafts Store", description: "Sell unique handmade items on platforms like Etsy or your own website." },
  { id: 4, category: "E-commerce", idea: "Subscription Box Service", description: "Curate and deliver themed boxes of products to subscribers monthly." },
  { id: 5, category: "E-commerce", idea: "Digital Products Store", description: "Sell ebooks, templates, courses, and other digital downloads." },
  { id: 6, category: "E-commerce", idea: "Vintage/Thrift Reselling", description: "Source and resell vintage clothing, furniture, or collectibles online." },
  { id: 7, category: "E-commerce", idea: "Pet Products Store", description: "Sell specialized pet food, toys, accessories, and supplies online." },
  { id: 8, category: "E-commerce", idea: "Eco-Friendly Products", description: "Sell sustainable and environmentally friendly products." },
  { id: 9, category: "E-commerce", idea: "Niche Electronics Store", description: "Specialize in specific electronics like drones, smart home devices, or gaming accessories." },
  { id: 10, category: "E-commerce", idea: "Health Supplements Store", description: "Sell vitamins, supplements, and health products online." },
  { id: 11, category: "Services", idea: "Freelance Writing", description: "Write articles, blog posts, copywriting, or content for businesses." },
  { id: 12, category: "Services", idea: "Graphic Design Services", description: "Create logos, branding materials, social media graphics, and more." },
  { id: 13, category: "Services", idea: "Web Development Agency", description: "Build websites and web applications for clients." },
  { id: 14, category: "Services", idea: "SEO Consulting", description: "Help businesses improve their search engine rankings." },
  { id: 15, category: "Services", idea: "Social Media Management", description: "Manage social media accounts and create content for brands." },
  { id: 16, category: "Services", idea: "Virtual Assistant Services", description: "Provide administrative support to businesses remotely." },
  { id: 17, category: "Services", idea: "Video Editing Services", description: "Edit videos for YouTubers, businesses, and content creators." },
  { id: 18, category: "Services", idea: "Podcast Production", description: "Help clients launch, edit, and produce podcasts." },
  { id: 19, category: "Services", idea: "Translation Services", description: "Translate documents and content between languages." },
  { id: 20, category: "Services", idea: "Bookkeeping Services", description: "Manage financial records for small businesses remotely." },
  { id: 21, category: "Education", idea: "Online Course Creation", description: "Create and sell courses on platforms like Udemy, Teachable, or your own site." },
  { id: 22, category: "Education", idea: "Online Tutoring", description: "Teach students subjects like math, science, languages, or test prep." },
  { id: 23, category: "Education", idea: "Language Teaching", description: "Teach your native language to students worldwide via video calls." },
  { id: 24, category: "Education", idea: "Music Lessons Online", description: "Teach instruments or music theory through video lessons." },
  { id: 25, category: "Education", idea: "Coding Bootcamp", description: "Teach programming skills through intensive online courses." },
  { id: 26, category: "Education", idea: "Art Classes Online", description: "Teach drawing, painting, or digital art techniques." },
  { id: 27, category: "Education", idea: "Fitness Coaching", description: "Create workout programs and coach clients virtually." },
  { id: 28, category: "Education", idea: "Life Coaching", description: "Help clients achieve personal and professional goals." },
  { id: 29, category: "Education", idea: "Career Coaching", description: "Help job seekers with resumes, interviews, and career planning." },
  { id: 30, category: "Education", idea: "Cooking Classes", description: "Teach cooking techniques and recipes through video tutorials." },
  { id: 31, category: "Content", idea: "YouTube Channel", description: "Create video content and monetize through ads, sponsorships, and merchandise." },
  { id: 32, category: "Content", idea: "Blogging", description: "Create a niche blog and monetize through ads, affiliates, and sponsored content." },
  { id: 33, category: "Content", idea: "Podcast", description: "Start a podcast and monetize through sponsorships and listener support." },
  { id: 34, category: "Content", idea: "Newsletter Business", description: "Build an email list and monetize through subscriptions or sponsorships." },
  { id: 35, category: "Content", idea: "TikTok Content Creator", description: "Create short-form videos and earn through creator fund and brand deals." },
  { id: 36, category: "Content", idea: "Instagram Influencer", description: "Build a following and partner with brands for sponsored content." },
  { id: 37, category: "Content", idea: "Twitch Streaming", description: "Stream gaming or other content and earn through subscriptions and donations." },
  { id: 38, category: "Content", idea: "Stock Photography", description: "Sell photos on stock photography websites." },
  { id: 39, category: "Content", idea: "Stock Video/Footage", description: "Create and sell video clips on stock footage platforms." },
  { id: 40, category: "Content", idea: "Music Production/Licensing", description: "Create music and license it for videos, ads, and other media." },
  { id: 41, category: "Tech", idea: "SaaS Product", description: "Build and sell software as a service to businesses or consumers." },
  { id: 42, category: "Tech", idea: "Mobile App Development", description: "Create mobile apps and monetize through downloads or in-app purchases." },
  { id: 43, category: "Tech", idea: "Browser Extension", description: "Develop useful browser extensions and monetize through premium features." },
  { id: 44, category: "Tech", idea: "WordPress Plugin Development", description: "Create and sell WordPress plugins to website owners." },
  { id: 45, category: "Tech", idea: "Shopify App Development", description: "Build apps for Shopify store owners." },
  { id: 46, category: "Tech", idea: "API Service", description: "Create an API that developers pay to use." },
  { id: 47, category: "Tech", idea: "AI/ML Services", description: "Offer AI-powered solutions for businesses." },
  { id: 48, category: "Tech", idea: "Cybersecurity Consulting", description: "Help businesses protect their digital assets." },
  { id: 49, category: "Tech", idea: "Cloud Consulting", description: "Help businesses migrate to and optimize cloud services." },
  { id: 50, category: "Tech", idea: "Data Analytics Services", description: "Analyze data and provide insights for businesses." },
  { id: 51, category: "Marketing", idea: "Affiliate Marketing", description: "Promote products and earn commissions on sales." },
  { id: 52, category: "Marketing", idea: "Email Marketing Agency", description: "Create and manage email campaigns for businesses." },
  { id: 53, category: "Marketing", idea: "PPC Advertising Agency", description: "Manage pay-per-click advertising campaigns." },
  { id: 54, category: "Marketing", idea: "Influencer Marketing Agency", description: "Connect brands with influencers for campaigns." },
  { id: 55, category: "Marketing", idea: "Content Marketing Agency", description: "Create content strategies and produce content for brands." },
  { id: 56, category: "Marketing", idea: "Brand Strategy Consulting", description: "Help businesses develop their brand identity and strategy." },
  { id: 57, category: "Marketing", idea: "PR Services", description: "Help businesses get media coverage and manage reputation." },
  { id: 58, category: "Marketing", idea: "Amazon FBA Consulting", description: "Help sellers optimize their Amazon business." },
  { id: 59, category: "Marketing", idea: "Conversion Rate Optimization", description: "Help businesses improve their website conversion rates." },
  { id: 60, category: "Marketing", idea: "Market Research Services", description: "Conduct market research for businesses launching products." },
  { id: 61, category: "Creative", idea: "Logo Design Service", description: "Create professional logos for businesses and startups." },
  { id: 62, category: "Creative", idea: "UI/UX Design Services", description: "Design user interfaces and experiences for apps and websites." },
  { id: 63, category: "Creative", idea: "Animation Services", description: "Create animated videos and graphics for businesses." },
  { id: 64, category: "Creative", idea: "Voice Over Services", description: "Provide voice recordings for videos, ads, and audiobooks." },
  { id: 65, category: "Creative", idea: "Photography Services", description: "Offer remote photo editing or local photography services." },
  { id: 66, category: "Creative", idea: "3D Modeling Services", description: "Create 3D models for games, products, or architecture." },
  { id: 67, category: "Creative", idea: "NFT Art Creation", description: "Create and sell digital art as NFTs." },
  { id: 68, category: "Creative", idea: "Custom Illustration", description: "Create illustrations for books, games, and marketing materials." },
  { id: 69, category: "Creative", idea: "Interior Design Consulting", description: "Provide virtual interior design consultations." },
  { id: 70, category: "Creative", idea: "Event Planning Services", description: "Plan virtual or hybrid events for businesses." },
  { id: 71, category: "Finance", idea: "Financial Planning Services", description: "Help individuals and businesses with financial planning." },
  { id: 72, category: "Finance", idea: "Tax Preparation Services", description: "Prepare taxes for individuals and small businesses." },
  { id: 73, category: "Finance", idea: "Investment Advisory", description: "Provide investment advice and portfolio management." },
  { id: 74, category: "Finance", idea: "Cryptocurrency Trading Education", description: "Teach people about crypto trading and investing." },
  { id: 75, category: "Finance", idea: "Forex Trading Signals", description: "Provide trading signals and education for forex traders." },
  { id: 76, category: "Finance", idea: "Crowdfunding Consulting", description: "Help businesses launch successful crowdfunding campaigns." },
  { id: 77, category: "Finance", idea: "Grant Writing Services", description: "Write grant proposals for nonprofits and businesses." },
  { id: 78, category: "Finance", idea: "Business Plan Writing", description: "Write professional business plans for startups." },
  { id: 79, category: "Finance", idea: "Invoice Factoring Platform", description: "Create a platform for invoice factoring services." },
  { id: 80, category: "Finance", idea: "Personal Finance Coaching", description: "Help individuals manage their personal finances and budgeting." },
  { id: 81, category: "Health", idea: "Telemedicine Platform", description: "Create a platform connecting patients with healthcare providers." },
  { id: 82, category: "Health", idea: "Mental Health Coaching", description: "Provide mental health support and coaching online." },
  { id: 83, category: "Health", idea: "Nutrition Consulting", description: "Create meal plans and provide nutrition advice." },
  { id: 84, category: "Health", idea: "Yoga Instruction Online", description: "Teach yoga classes and create yoga programs." },
  { id: 85, category: "Health", idea: "Meditation App/Content", description: "Create meditation content or apps." },
  { id: 86, category: "Health", idea: "Sleep Coaching", description: "Help clients improve their sleep quality." },
  { id: 87, category: "Health", idea: "Senior Care Coordination", description: "Help families coordinate care for elderly relatives." },
  { id: 88, category: "Health", idea: "Health Food Delivery", description: "Deliver healthy, prepared meals to customers." },
  { id: 89, category: "Health", idea: "Wellness Retreats Organization", description: "Organize virtual or physical wellness retreats." },
  { id: 90, category: "Health", idea: "Physical Therapy Online", description: "Provide virtual physical therapy consultations." },
  { id: 91, category: "Other", idea: "Domain Flipping", description: "Buy and sell domain names for profit." },
  { id: 92, category: "Other", idea: "Website Flipping", description: "Buy, improve, and sell websites." },
  { id: 93, category: "Other", idea: "App Flipping", description: "Buy, improve, and sell mobile apps." },
  { id: 94, category: "Other", idea: "Online Arbitrage", description: "Buy products cheap online and resell for profit." },
  { id: 95, category: "Other", idea: "Remote Notary Services", description: "Provide online notarization services." },
  { id: 96, category: "Other", idea: "Resume Writing Service", description: "Write and optimize resumes for job seekers." },
  { id: 97, category: "Other", idea: "Transcription Services", description: "Transcribe audio and video content." },
  { id: 98, category: "Other", idea: "Online Legal Services", description: "Provide basic legal document preparation." },
  { id: 99, category: "Other", idea: "Pet Sitting Platform", description: "Create a platform connecting pet owners with sitters." },
  { id: 100, category: "Other", idea: "Online Wedding Planning", description: "Help couples plan their weddings virtually." }
];

const categories = [...new Set(businessIdeas.map(item => item.category))];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredIdeas = selectedCategory === 'All' 
    ? businessIdeas 
    : businessIdeas.filter(item => item.category === selectedCategory);

  const generatePDF = async () => {
    setIsGenerating(true);
    
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF();
      
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 20;
      const maxWidth = pageWidth - (margin * 2);
      let yPosition = margin;
      
      // Title
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text('100 Online Business Ideas', pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 15;
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text('Your Guide to Starting an Online Business in 2024', pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 20;
      
      // Group ideas by category
      const groupedIdeas = {};
      businessIdeas.forEach(item => {
        if (!groupedIdeas[item.category]) {
          groupedIdeas[item.category] = [];
        }
        groupedIdeas[item.category].push(item);
      });
      
      // Add each category and its ideas
      Object.keys(groupedIdeas).forEach((category, catIndex) => {
        // Check if we need a new page for category header
        if (yPosition > pageHeight - 60) {
          doc.addPage();
          yPosition = margin;
        }
        
        // Category header
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 102, 204);
        doc.text(category, margin, yPosition);
        yPosition += 10;
        
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(10);
        
        groupedIdeas[category].forEach((item, index) => {
          // Check if we need a new page
          if (yPosition > pageHeight - 40) {
            doc.addPage();
            yPosition = margin;
          }
          
          // Idea title
          doc.setFont('helvetica', 'bold');
          doc.text(`${item.id}. ${item.idea}`, margin, yPosition);
          yPosition += 5;
          
          // Description
          doc.setFont('helvetica', 'normal');
          const lines = doc.splitTextToSize(item.description, maxWidth);
          doc.text(lines, margin + 5, yPosition);
          yPosition += (lines.length * 4) + 8;
        });
        
        yPosition += 5;
      });
      
      // Footer on last page
      const totalPages = doc.internal.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(128, 128, 128);
        doc.text(`Page ${i} of ${totalPages}`, pageWidth / 2, pageHeight - 10, { align: 'center' });
      }
      
      doc.save('100-online-business-ideas.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
    
    setIsGenerating(false);
  };

  return (
    <>
      <Head>
        <title>100 Online Business Ideas - Start Your Online Business Today</title>
        <meta name="description" content="Discover 100 profitable online business ideas you can start today. Download our free PDF guide." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className="container">
        <header>
          <h1>100 Online Business Ideas</h1>
          <p className="subtitle">Your comprehensive guide to starting a profitable online business in 2024</p>
          <button 
            className="download-btn"
            onClick={generatePDF}
            disabled={isGenerating}
          >
            {isGenerating ? 'Generating PDF...' : '📄 Download PDF'}
          </button>
        </header>

        <div className="filter-section">
          <label>Filter by Category:</label>
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories ({businessIdeas.length})</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat} ({businessIdeas.filter(i => i.category === cat).length})
              </option>
            ))}
          </select>
        </div>

        <div className="ideas-grid">
          {filteredIdeas.map((item) => (
            <div key={item.id} className="idea-card">
              <span className="idea-number">#{item.id}</span>
              <span className="idea-category">{item.category}</span>
              <h3>{item.idea}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <footer>
          <p>Start your online business journey today!</p>
          <button 
            className="download-btn"
            onClick={generatePDF}
            disabled={isGenerating}
          >
            {isGenerating ? 'Generating PDF...' : '📄 Download Complete PDF Guide'}
          </button>
        </footer>
      </div>

      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
        }

        header {
          text-align: center;
          padding: 40px 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 16px;
          color: white;
          margin-bottom: 30px;
        }

        h1 {
          font-size: 2.5rem;
          margin-bottom: 10px;
        }

        .subtitle {
          font-size: 1.1rem;
          opacity: 0.9;
          margin-bottom: 20px;
        }

        .download-btn {
          background: white;
          color: #667eea;
          border: none;
          padding: 15px 30px;
          font-size: 1.1rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .download-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }

        .download-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .filter-section {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 30px;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 12px;
        }

        .filter-section label {
          font-weight: 600;
          color: #333;
        }

        .filter-section select {
          padding: 10px 15px;
          font-size: 1rem;
          border: 2px solid #ddd;
          border-radius: 8px;
          background: white;
          cursor: pointer;
        }

        .ideas-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }

        .idea-card {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          transition: transform 0.2s, box-shadow 0.2s;
          position: relative;
        }

        .idea-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        }

        .idea-number {
          position: absolute;
          top: 15px;
          right: 15px;
          background: #667eea;
          color: white;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .idea-category {
          display: inline-block;
          background: #e8f4fd;
          color: #0066cc;
          padding: 4px 10px;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .idea-card h3 {
          color: #333;
          margin-bottom: 10px;
          font-size: 1.1rem;
        }

        .idea-card p {
          color: #666;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        footer {
          text-align: center;
          padding: 40px;
          background: #f8f9fa;
          border-radius: 16px;
        }

        footer p {
          font-size: 1.2rem;
          color: #333;
          margin-bottom: 20px;
        }

        footer .download-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        @media (max-width: 768px) {
          h1 {
            font-size: 1.8rem;
          }

          .ideas-grid {
            grid-template-columns: 1fr;
          }

          .filter-section {
            flex-direction: column;
            align-items: stretch;
          }
        }
      `}</style>

      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          background: #f0f2f5;
        }
      `}</style>
    </>
  );
}
