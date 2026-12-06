import type { Messages } from '../messages';

export const en: Messages = {
  lobby: { title: 'Games', play: 'Play now' },
  market: {
    uk: { name: 'United Kingdom', helpline: 'National Gambling Helpline: 0808 8020 133' },
    mt: { name: 'Malta', helpline: 'Responsible Gaming Foundation: 1777' },
    se: { name: 'Sweden', helpline: 'Stödlinjen: 020-81 91 00' },
    on: { name: 'Ontario', helpline: 'ConnexOntario: 1-866-531-2600' },
  },
  regulator: {
    ukgc: { licence: 'Licensed and regulated by the Gambling Commission' },
    mga: { licence: 'Licensed by the Malta Gaming Authority' },
    sga: { licence: 'Licensed by the Swedish Gambling Authority' },
    agco: { licence: 'Registered with the Alcohol and Gaming Commission of Ontario' },
  },
};
