const mqtt = require('mqtt');
const logger = require('../utils/logger');

const MQTT_URL = process.env.MQTT_URL || 'mqtt://broker.hivemq.com:1883';
const MQTT_USERNAME = process.env.MQTT_USERNAME || '';
const MQTT_PASSWORD = process.env.MQTT_PASSWORD || '';
const MQTT_SUBSCRIBE_TOPIC = process.env.MQTT_SUBSCRIBE_TOPIC || 'studio/#';

const options = {
  username: MQTT_USERNAME || undefined,
  password: MQTT_PASSWORD || undefined,
  reconnectPeriod: 5000
};

const client = mqtt.connect(MQTT_URL, options);

client.on('connect', () => {
  logger.info(`Connected to MQTT broker: ${MQTT_URL}`);
  // subscribe default topik
  client.subscribe(MQTT_SUBSCRIBE_TOPIC, { qos: 0 }, (err) => {
    if (err) logger.error('MQTT subscribe error', err);
    else logger.info(`Subscribed to ${MQTT_SUBSCRIBE_TOPIC}`);
  });
});

client.on('reconnect', () => logger.info('Reconnecting to MQTT...'));
client.on('error', (err) => logger.error('MQTT error', err));
client.on('offline', () => logger.info('MQTT offline'));

module.exports = client;
