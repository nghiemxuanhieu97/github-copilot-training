/**
 * Slide registry — single source of truth for presentation order.
 * Add or reorder slides here only.
 * Replace SlidePlaceholder-backed components with real ones in Phase 2.
 */
import type { SlideConfig } from '../utils/types'
import { Slide01PromptRecap }     from './Slide01PromptRecap'
import { Slide02PromptLimit }     from './Slide02PromptLimit'
import { Slide03PromptFiles }     from './Slide03PromptFiles'
import { Slide04InstructionFiles }from './Slide04InstructionFiles'
import { Slide05AgentBuild }      from './Slide05AgentBuild'
import { Slide06AgentTools }      from './Slide06AgentTools'
import { Slide07MCPFromScratch }  from './Slide07MCPFromScratch'
import { Slide08MCPDemo }         from './Slide08MCPDemo'
import { Slide09FinalWorkflow }   from './Slide09FinalWorkflow'
import { Slide10QnA }             from './Slide10QnA'

export const slides: SlideConfig[] = [
  { id: 'slide-01', number: '01', title: 'Prompt Engineering Recap', component: Slide01PromptRecap      },
  { id: 'slide-02', number: '02', title: 'Why Prompt Is Not Enough', component: Slide02PromptLimit      },
  { id: 'slide-03', number: '03', title: 'Prompt Files in VSCode',   component: Slide03PromptFiles      },
  { id: 'slide-04', number: '04', title: 'Instruction Files',        component: Slide04InstructionFiles },
  { id: 'slide-05', number: '05', title: 'Agent From Scratch',       component: Slide05AgentBuild       },
  { id: 'slide-06', number: '06', title: 'Agent Tools & Workflow',   component: Slide06AgentTools       },
  { id: 'slide-07', number: '07', title: 'MCP From Scratch',         component: Slide07MCPFromScratch   },
  { id: 'slide-08', number: '08', title: 'MCP Demo Flow',            component: Slide08MCPDemo          },
  { id: 'slide-09', number: '09', title: 'Final Workflow',           component: Slide09FinalWorkflow    },
  { id: 'slide-10', number: '10', title: 'Q&A',                      component: Slide10QnA             },
]
