import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface AnalysisResult {
  page1: {
    summary: string;
    problem: string;
    solution: string;
    targetMarket: {
      customers: string;
      demographics: string;
      demand: string;
    };
    valueProp: {
      unique: string;
      whyChoose: string;
      benefits: string;
    };
  };
  page2: {
    industry: {
      category: string;
      trends: string;
      growth: string;
    };
    competitors: {
      list: string;
      comparison: string;
      gaps: string;
    };
    opportunity: {
      size: string;
      expansion: string;
      future: string;
    };
  };
  page3: {
    swot: {
      strengths: string[];
      weaknesses: string[];
      opportunities: string[];
      threats: string[];
    };
  };
  page4: {
    risks: {
      financial: { desc: string; level: string };
      market: { desc: string; level: string };
      operational: { desc: string; level: string };
      legal: { desc: string; level: string };
    };
  };
  page5: {
    suggestions: {
      businessModel: string;
      marketing: string;
      product: string;
    };
  };
  page6: {
    readiness: {
      score: number;
      innovation: number;
      demand: number;
      advantage: number;
      feasibility: number;
      scalability: number;
      recommendation: string;
    };
  };
  page7: {
    actionPlan: string[];
  };
  followUpQuestions: string[];
}

export async function analyzeStartupIdea(idea: string): Promise<AnalysisResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: `Analyze the following startup idea and provide a professional consultancy report in JSON format. 
    Idea: ${idea}
    
    Ensure the tone is professional, insightful, and helpful for a founder. 
    If the idea is too vague, still provide the best possible analysis but include specific follow-up questions to help the founder refine it.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          page1: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              problem: { type: Type.STRING },
              solution: { type: Type.STRING },
              targetMarket: {
                type: Type.OBJECT,
                properties: {
                  customers: { type: Type.STRING },
                  demographics: { type: Type.STRING },
                  demand: { type: Type.STRING }
                }
              },
              valueProp: {
                type: Type.OBJECT,
                properties: {
                  unique: { type: Type.STRING },
                  whyChoose: { type: Type.STRING },
                  benefits: { type: Type.STRING }
                }
              }
            }
          },
          page2: {
            type: Type.OBJECT,
            properties: {
              industry: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  trends: { type: Type.STRING },
                  growth: { type: Type.STRING }
                }
              },
              competitors: {
                type: Type.OBJECT,
                properties: {
                  list: { type: Type.STRING },
                  comparison: { type: Type.STRING },
                  gaps: { type: Type.STRING }
                }
              },
              opportunity: {
                type: Type.OBJECT,
                properties: {
                  size: { type: Type.STRING },
                  expansion: { type: Type.STRING },
                  future: { type: Type.STRING }
                }
              }
            }
          },
          page3: {
            type: Type.OBJECT,
            properties: {
              swot: {
                type: Type.OBJECT,
                properties: {
                  strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                  weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
                  opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
                  threats: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            }
          },
          page4: {
            type: Type.OBJECT,
            properties: {
              risks: {
                type: Type.OBJECT,
                properties: {
                  financial: { type: Type.OBJECT, properties: { desc: { type: Type.STRING }, level: { type: Type.STRING } } },
                  market: { type: Type.OBJECT, properties: { desc: { type: Type.STRING }, level: { type: Type.STRING } } },
                  operational: { type: Type.OBJECT, properties: { desc: { type: Type.STRING }, level: { type: Type.STRING } } },
                  legal: { type: Type.OBJECT, properties: { desc: { type: Type.STRING }, level: { type: Type.STRING } } }
                }
              }
            }
          },
          page5: {
            type: Type.OBJECT,
            properties: {
              suggestions: {
                type: Type.OBJECT,
                properties: {
                  businessModel: { type: Type.STRING },
                  marketing: { type: Type.STRING },
                  product: { type: Type.STRING }
                }
              }
            }
          },
          page6: {
            type: Type.OBJECT,
            properties: {
              readiness: {
                type: Type.OBJECT,
                properties: {
                  score: { type: Type.NUMBER },
                  innovation: { type: Type.NUMBER },
                  demand: { type: Type.NUMBER },
                  advantage: { type: Type.NUMBER },
                  feasibility: { type: Type.NUMBER },
                  scalability: { type: Type.NUMBER },
                  recommendation: { type: Type.STRING }
                }
              }
            }
          },
          page7: {
            type: Type.OBJECT,
            properties: {
              actionPlan: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          followUpQuestions: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      }
    }
  });

  return JSON.parse(response.text);
}
