import type { Messages } from '../messages';

export const fr: Messages = {
  lobby: { title: 'Jeux', play: 'Jouer' },
  market: {
    uk: { name: 'Royaume-Uni', helpline: "Ligne d'aide nationale : 0808 8020 133" },
    mt: { name: 'Malte', helpline: 'Responsible Gaming Foundation : 1777' },
    se: { name: 'Suède', helpline: 'Stödlinjen : 020-81 91 00' },
    on: { name: 'Ontario', helpline: 'ConnexOntario : 1 866 531-2600' },
  },
  regulator: {
    ukgc: { licence: 'Licence délivrée par la Gambling Commission' },
    mga: { licence: 'Licence délivrée par la Malta Gaming Authority' },
    sga: { licence: "Licence délivrée par l'autorité suédoise des jeux" },
    agco: { licence: "Inscrit auprès de la Commission des alcools et des jeux de l'Ontario" },
  },
};
