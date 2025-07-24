import { ScrollArea } from "@/components/ui/scroll-area";
import { bookContent as paperContent } from "@shared/book-content";

// Create a table of contents based on the current book content
const createTableOfContents = () => {
  const tableOfContents: Array<{ id: string; title: string; level: number }> = [];
  


  // Create navigation items based on the actual causality document structure
  const mainSections = [
    { id: 'section-1-0', title: '1.0 The basics' },
    { id: 'section-2-0', title: '2.0 Causation a relation between events, not objects' },
    { id: 'section-3-0', title: '3.0 Causes as INUS-conditions' },
    { id: 'section-4-0', title: '4.0 Aristotle on causality' },
    { id: 'section-4-1', title: '4.1 The importance of the expression "in virtue of" in causal discourse' },
    { id: 'section-4-2', title: '4.2 Functionalism, content-externalism' },
    { id: 'section-4-3', title: '4.3 Program-causality' },
    { id: 'section-5-0', title: '5.0 Hume\'s first analysis of causality: causality = regularity' },
    { id: 'section-5-1', title: '5.1 Problem #1 with Hume\'s analysis: It doesn\'t distinguish between actual causation and pseudo-causation' },
    { id: 'section-5-2', title: '5.2 Problem #2: Hume\'s analysis entails that events can\'t be space-time neighbors without one of them causing the other to occur' },
    { id: 'section-5-3', title: '5.3 Problem #3: Hume\'s analysis is viciously circular' },
    { id: 'section-5-4', title: '5.4 Hume\'s denial of causality based on a pseudo-empirical, crypto-a priori argument' },
    { id: 'section-6-0', title: '6.0 Hume\'s second analysis of causality: the counterfactual analysis' },
    { id: 'section-6-1', title: '6.1 Why, even if it\'s extensionally correct, CF is false' },
    { id: 'section-6-1-2', title: '6.1.2 The vicious circularity of CF, and an outline of a positive analysis of counterfactual truth' },
    { id: 'section-6-2', title: '6.2 Why CF isn\'t extensionally correct' },
    { id: 'section-6-3', title: '6.3 David Lewis\' analysis of counterfactual truth and his concomitant defense of the counterfactual analysis' },
    { id: 'section-6-3-1', title: '6.3.1 The role of other worlds in Lewis\' analysis' },
    { id: 'section-6-3-2', title: '6.3.2 Some consequences of modal realism' },
    { id: 'section-6-3-3', title: '6.3.3 Some consequences of modal realism' },
    { id: 'section-6-4', title: '6.4 How Lewis\' realism about possible worlds almost saves the day for the Humean' }
  ];

  mainSections.forEach(section => {
    // Determine level based on section numbering
    let level = 0;
    if (section.title.match(/^\d+\.\d+\.\d+/)) {
      level = 2; // e.g., 6.3.1
    } else if (section.title.match(/^\d+\.\d+/)) {
      level = 1; // e.g., 4.1, 5.2
    } else {
      level = 0; // e.g., 1.0, 2.0
    }
    
    tableOfContents.push({
      id: section.id,
      title: section.title,
      level: level
    });
  });
  
  return tableOfContents;
};

const tableOfContents = createTableOfContents();



export default function NavigationSidebar() {
  const handleNavClick = (id: string) => {
    console.log(`Clicking navigation item: ${id}`);
    
    // First try to find exact ID match
    let element = document.getElementById(id);
    console.log(`Found element by ID: ${!!element}`);
    
    // If not found, search for elements with data-section-id attribute
    if (!element) {
      element = document.querySelector(`[data-section-id="${id}"]`) as HTMLElement;
      console.log(`Found element by data-section-id: ${!!element}`);
    }
    
    // If still not found, search for the section title in the document content
    if (!element) {
      const sectionTitle = id.replace('section-', '').replace(/-/g, '.'); // Convert section-5-1 to 5.1
      console.log(`Searching for section title: ${sectionTitle}`);
      
      const contentArea = document.querySelector('[data-document-content]');
      if (contentArea) {
        const allElements = contentArea.querySelectorAll('h1, h2, h3, h4, h5, h6, p, div, strong');
        for (let i = 0; i < allElements.length; i++) {
          const el = allElements[i];
          const textContent = el.textContent || '';
          
          // Look for elements containing the section number
          if (textContent.includes(sectionTitle) && textContent.length < 200) {
            element = el as HTMLElement;
            console.log(`Found element by section title search: ${el.tagName} - ${textContent.substring(0, 50)}`);
            break;
          }
        }
      }
    }
    
    if (element) {
      console.log(`Scrolling to element: ${element.tagName}#${element.id || 'no-id'}`);
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      
      // Add a temporary highlight to show the user where they landed
      element.style.backgroundColor = '#fef3c7';
      setTimeout(() => {
        element.style.backgroundColor = '';
      }, 2000);
    } else {
      console.log(`No element found for navigation ID: ${id}`);
    }
  };

  return (
    <aside className="w-48 bg-card shadow-sm border-r border-border sticky top-16 h-[calc(100vh-160px)]">
      <div className="p-3 h-full flex flex-col">
        <h3 className="font-inter font-semibold text-sm text-foreground mb-3 flex-shrink-0">
          Table of Contents
        </h3>
        <ScrollArea className="flex-1 h-full">
          <div className="pr-2">
            <nav className="space-y-1">
              {tableOfContents.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => handleNavClick(entry.id)}
                  className={`block w-full text-left px-2 py-1.5 text-xs hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded transition-colors font-normal ${
                    entry.level === 0 ? 'text-slate-800 dark:text-slate-200' : 
                    entry.level === 1 ? 'pl-4 text-slate-700 dark:text-slate-300' : 
                    'pl-6 text-slate-700 dark:text-slate-300'
                  }`}
                  title={entry.title}
                >
                  <span className="block text-xs leading-tight whitespace-normal">
                    {entry.title}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </ScrollArea>
      </div>
    </aside>
  );
}
