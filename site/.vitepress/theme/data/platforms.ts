export type Guide = {title: string; detail: string; to: string};
export type Platform = {id: string; route: string; name: string; tag: string; kicker: string; summary: string; icon: string; core: boolean; points: string[]; guides: Guide[]; next?: string};

export const platformList: Platform[] = [
  {id: 'hyper-v', route: '/hyper-v/', name: 'Hyper-V', tag: 'Hyper-V', kicker: 'Private cloud on Windows Server', icon: '◫', core: true,
    summary: 'Build and run private clouds on Windows Server Hyper-V and failover clustering, on hardware you choose, with or without Azure.',
    points: ['Any hardware certified for Windows Server, including servers and SANs you already own', 'Runs with or without Azure; Azure Arc is optional', 'Storage Spaces Direct, a SAN, or three-tier'],
    guides: [
      {title: 'Hyper-V private clouds', detail: 'Where to start: discover the estate, then design the next one.', to: '/docs/hyper-v/'},
      {title: 'Hyper-V on Microsoft Learn', detail: 'Microsoft\'s product documentation for Hyper-V on Windows Server.', to: 'https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/overview'},
      {title: 'Pay-as-you-go through Azure Arc', detail: 'License Windows Server by the core, billed through Azure.', to: 'https://learn.microsoft.com/en-us/windows-server/get-started/windows-server-pay-as-you-go'},
    ],
    next: 'A step-by-step Hyper-V implementation guide is being written: foundation, hosts, networking, storage, the failover cluster, management and security, protection, migration from VMware, and day 2.'},
  {id: 'azure-local', route: '/azure-local/', name: 'Azure Local', tag: 'Azure Local', kicker: 'Private cloud, managed from Azure', icon: '▦', core: true,
    summary: 'Deploy and run Azure Local on validated hardware: deployed, managed and updated from Azure.',
    points: ['Validated nodes or integrated systems from the Azure Local catalog', 'Deployed, managed and updated from Azure', 'Azure services on-premises: AKS, Azure Virtual Desktop, Arc VMs'],
    guides: [
      {title: 'Planning', detail: 'Discovery sessions, requirements and sizing.', to: 'https://azurelocal.cloud/docs/planning/'},
      {title: 'Design', detail: 'Reference designs for network, storage and identity.', to: 'https://azurelocal.cloud/docs/design/'},
      {title: 'Implementation', detail: 'The manual walkthrough, part by part, with every script in the toolkit.', to: 'https://azurelocal.cloud/docs/implementation/'},
      {title: 'Operations', detail: 'Run the cluster: updates, maintenance and capacity.', to: 'https://azurelocal.cloud/docs/operations/'},
      {title: 'Automation', detail: 'The same work, automated: pipelines and orchestrated runs.', to: 'https://azurelocal.cloud/docs/automation/'},
      {title: 'Azure Local on Microsoft Learn', detail: 'Microsoft\'s product documentation and requirements.', to: 'https://learn.microsoft.com/en-us/azure/azure-local/overview'},
    ]},
  {id: 'azure-arc', route: '/azure-arc/', name: 'Azure Arc', tag: 'Azure Arc', kicker: 'Across both', icon: '◎', core: false,
    summary: 'Arc-enable Hyper-V hosts and VMs and Azure Local: one control plane for both private clouds.',
    points: [],
    guides: [
      {title: 'Azure Arc', detail: 'Connecting infrastructure to Azure management capabilities.', to: '/docs/azure-arc/'},
    ]},
  {id: 'operations', route: '/operations/', name: 'Hybrid operations', tag: 'Hybrid operations', kicker: 'Across both', icon: '⟳', core: false,
    summary: 'Monitoring, ITSM, identity, backup and automation for both private clouds.',
    points: [],
    guides: [
      {title: 'Hybrid operations', detail: 'Discovery, monitoring, resilience and automation.', to: '/docs/hybrid-operations/'},
    ]},
];
export const corePlatforms = platformList.filter(p => p.core);
export const crossPlatforms = platformList.filter(p => !p.core);

export const journey: {stage: string; hyperV: string[]; azureLocal: string[]}[] = [
  {stage: 'Discover', hyperV: ['Hyper-V Surveyor'], azureLocal: ['Ranger', 'Beacon']},
  {stage: 'Plan and size', hyperV: ['Hyper-V Surveyor'], azureLocal: ['Surveyor']},
  {stage: 'Design', hyperV: ['Hyper-V Trailwright', 'Draftsman'], azureLocal: ['Azure Local Trailwright', 'Draftsman']},
  {stage: 'Deploy', hyperV: ['Hybrid Infrastructure Toolkit'], azureLocal: ['ZTP', 'Sonar']},
  {stage: 'Validate', hyperV: [], azureLocal: ['Loadtools', 'Ranger']},
  {stage: 'Operate', hyperV: ['Hybrid Health Monitoring'], azureLocal: ['Sonar', 'S2D Cartographer']},
];

export const comparison: [string, string, string][] = [
  ['What it is', 'Windows Server Datacenter with the Hyper-V role and failover clustering', 'Microsoft\'s hybrid infrastructure platform, deployed and managed from Azure'],
  ['Hardware', 'Any hardware certified for Windows Server; reuse servers and SANs you own', 'Validated nodes or integrated systems from the Azure Local catalog'],
  ['Licensing', 'Windows Server licenses per core, or pay-as-you-go through Azure Arc', 'A per-core subscription billed through Azure'],
  ['Azure connection', 'Not required; Azure Arc is optional', 'Required for deployment, management and billing; disconnected operations for some scenarios'],
  ['Management', 'Windows Admin Center, System Center, PowerShell', 'Azure portal, Azure CLI and ARM templates, Windows Admin Center'],
  ['Updates', 'Cluster-Aware Updating, WSUS, or Azure Update Manager through Arc', 'Solution updates from Azure, including the hardware vendor\'s Solution Builder Extension'],
  ['Storage', 'Storage Spaces Direct, a SAN over Fibre Channel or iSCSI, or Scale-Out File Server', 'Storage Spaces Direct; check Microsoft Learn for external SAN support'],
  ['A good fit when', 'You want full control, no cloud dependency, or to reuse existing hardware', 'You want Azure-consistent management and Azure services on-premises'],
];