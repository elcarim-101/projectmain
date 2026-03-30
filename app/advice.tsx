interface BusinessData {
  sales: number;    
  expenses: number;   
  stock: number;    
}

interface DetailedAdvice {
  category: string;
  explanation: string;
  suggestion: string;
}


function formatMillion(value: number): string {
  return `${value.toFixed(2)} million FCFA`;
}

export default function generateDetailedAdvice({
  sales,
  expenses,
  stock
}: BusinessData): DetailedAdvice[] {

  const advice: DetailedAdvice[] = [];

  const profit = sales - expenses;

  if (sales < expenses) {

    advice.push({
      category: "High Risk – Loss",
      explanation:
        `Your business is making a loss of ${formatMillion(Math.abs(profit))}.`,
      suggestion:
        "Reduce expenses immediately or increase sales to avoid further losses."
    });

  }

  
  if (stock > 80 && sales < 0.5) {

    advice.push({
      category: "High Risk – Overstock",
      explanation:
        `You have ${stock} units in stock but low sales of ${formatMillion(sales)}.`,
      suggestion:
        "Run promotions, discounts, or reduce purchasing until stock reduces."
    });

  }

  
  if (expenses > sales * 0.9) {

    advice.push({
      category: "High Risk – Expense Overrun",
      explanation:
        `Expenses (${formatMillion(expenses)}) are very close to or exceeding sales.`,
      suggestion:
        "Cut non-essential costs and monitor spending carefully."
    });

  }


  

  if (profit > 0 && profit <= 0.5) {

    advice.push({
      category: "Medium Risk – Low Profit",
      explanation:
        `Profit is low (${formatMillion(profit)}).`,
      suggestion:
        "Look for ways to increase revenue or reduce operational costs."
    });

  }

  if (sales < 0.5) {

    advice.push({
      category: "Sales Improvement",
      explanation:
        `Sales are relatively low (${formatMillion(sales)}).`,
      suggestion:
        "Increase marketing, promotions, or customer engagement."
    });

  }


  

  if (profit > 0.5 && profit <= 2) {

    advice.push({
      category: "Low Risk – Stable",
      explanation:
        `Your profit is stable (${formatMillion(profit)}).`,
      suggestion:
        "Maintain your strategy while monitoring expenses."
    });

  }


  

  if (profit > 2) {

    advice.push({
      category: "Profit Opportunity",
      explanation:
        `Excellent profit of ${formatMillion(profit)}.`,
      suggestion:
        "Consider reinvesting into expansion, marketing, or new products."
    });

  }


  

  if (stock < 20) {

    advice.push({
      category: "Stock Alert",
      explanation:
        `Stock is low (${stock} units).`,
      suggestion:
        "Restock soon to prevent shortages."
    });

  }


  

  if (advice.length === 0) {

    advice.push({
      category: "All Clear",
      explanation:
        "No immediate risks detected.",
      suggestion:
        "Business is running smoothly. Continue monitoring performance."
    });

  }

  return advice;

}
