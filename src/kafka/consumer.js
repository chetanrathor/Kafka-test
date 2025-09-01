const { Kafka } = require('kafkajs');
// const fn = require('../../myFun')
const  path  = require('path')
const kafka = new Kafka({
  clientId: 'todo-app',
  brokers: ['localhost:9092'],
});

// console.log('kafka', kafka)
const consumer = kafka.consumer({ groupId: 'todo-group' });
// console.log('consumer', consumer)
const fn  = path.join(__dirname, '../../myFun')
fn()
const runConsumer = async () => {
  await consumer.connect();

  const topics = ['todo-created', 'todo-updated', 'todo-deleted'];
  for (const topic of topics) {
    await consumer.subscribe({ topic, fromBeginning: true });
  }

  await consumer.run({
    // eachMessage: async ({ topic, partition, message }) => {
    //   console.log(`[Kafka] Topic: ${topic} | Message:`, message.value.toString());
    // },
    eachMessage:  path.join(__dirname, '../../myFun')

  });
};

runConsumer().catch(console.error);
