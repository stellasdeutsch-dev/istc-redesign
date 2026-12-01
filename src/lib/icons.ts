// Picks an icon from the site's own sprite by the meaning of a label. Order matters: specific before general.
const RULES: [RegExp, string][] = [
  [/chemical/i, 'chemical'], [/biolog|biosafety|bio-?security|health/i, 'biological'], [/radiolog/i, 'radiological'],
  [/forensic/i, 'forensics'], [/export control|non-?prolif|wmd|weapons/i, 'export'], [/nuclear/i, 'nuclear'], [/border/i, 'border'],
  [/cbrn|security|safety culture/i, 'cbrn'], [/research|r&d|science/i, 'research'], [/capacity|retraining|training/i, 'capacity'],
  [/water|food/i, 'water'], [/renewable|clean/i, 'renewable'], [/energy|power/i, 'energy'], [/environment|ecolog/i, 'environment'],
  [/infrastructure/i, 'infrastructure'], [/disaster/i, 'disaster'], [/emergency/i, 'emergency'], [/waste/i, 'waste'], [/seismic/i, 'seismic'],
  [/risk/i, 'risk'], [/mission/i, 'mission'], [/vision/i, 'vision'], [/payment|grant pay/i, 'payment'], [/equipment|material/i, 'equipment'],
  [/travel|mobility/i, 'travel'], [/institutional support/i, 'support'], [/technical review|administration/i, 'review'], [/audit/i, 'audit'],
  [/approval|governing board|decision/i, 'approval'], [/summary proposal/i, 'proposal'], [/full proposal/i, 'signed'], [/post-selection|letter/i, 'letter'],
  [/headquarters/i, 'hq'], [/branch office|office/i, 'office'], [/cooperation|international|partner/i, 'globe'], [/policy|treaty|resolution/i, 'policy'],
  [/logo/i, 'logo'], [/guideline/i, 'reports'], [/media contact|contact/i, 'mail'], [/follow/i, 'visibility'], [/expert|roster|consultant/i, 'experts'],
  [/career|job|vacanc/i, 'career'], [/tender|procurement|contract/i, 'tender'], [/document|report|statut/i, 'reports'], [/news/i, 'news'],
  [/strategic|objective/i, 'mission'], [/intent|delivery|join/i, 'handshake'], [/portal/i, 'portal'],
];
export function iconFor(label: string): string {
  for (const [re, id] of RULES) if (re.test(label)) return id;
  return 'info';
}
