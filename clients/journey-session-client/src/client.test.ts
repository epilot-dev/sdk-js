import { getClient } from './client';

describe('client', () => {
  describe('getClient', () => {
    it('should inititalise and return client', async () => {
      const client = getClient();

      expect(client.api.initialized).toBe(true);
    });

    it('should have operations', async () => {
      const client = getClient();

      const operations = client.api.getOperations();

      expect(operations.map((op) => op.operationId).sort()).toEqual([
        'decideJourneySessionRevision',
        'discardJourneySession',
        'discardPublicJourneySession',
        'getHealth',
        'getJourneySession',
        'getJourneySessionDocument',
        'getJourneySessionProgress',
        'getJourneySessionRevision',
        'getPublicJourneySession',
        'getPublicJourneySessionDocument',
        'getPublicJourneySessionProgress',
        'handOffJourneySession',
        'handOffPublicJourneySession',
        'identifyJourneySession',
        'listJourneySessionOptions',
        'listJourneySessionRecords',
        'listJourneySessionRevisions',
        'listJourneySessions',
        'listPublicJourneySessionOptions',
        'listPublicJourneySessionRecords',
        'openJourneySessionForTask',
        'openJourneySessionHandoff',
        'openPublicJourneySessionHandoff',
        'returnJourneySessionHandoff',
        'returnPublicJourneySessionHandoff',
        'saveJourneySessionProgress',
        'savePublicJourneySessionProgress',
        'sendJourneySessionCommand',
        'sendPublicJourneySessionCommand',
        'setJourneySessionRevisionFlags',
        'startJourneySession',
        'startPublicJourneySession',
      ]);
    });

    it('should have a default server defined', async () => {
      const client = getClient();

      expect(client.defaults.baseURL).toBeDefined();
    });
  });
});
