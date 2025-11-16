var amqplib = require('amqplib/callback_api');
const fs = require('fs');

exports.send_image = function(path) {

    console.log("Enviando imagem para o RabbitMQ...");

    //connect to RabbitMQ server
    // amqplib.connect('amqp://admin:admin@localhost', function(error0, connection) {
    amqplib.connect('amqp://admin:admin@rabbitmq', function(error0, connection) {
        if (error0) {
            console.log(error0)
            throw error0;
        }  

        console.log("Conectado ao RabbitMQ com sucesso.");
        
        //create communication channel
        connection.createChannel(function(error1, channel) {
            if (error1) {
                throw error1;
            }

            console.log("Canal de comunicação criado.");

            var exchange = 'image_management';   //nome da exchange
            channel.assertExchange(exchange, 'fanout', {//exchange do tipo 'direct' roteia as mensagens para as filas com base na routing key
                durable: false
            });

            const img = fs.readFileSync(path);
            console.log("Imagem lida do disco.");

            channel.publish(exchange, '', img); 
            console.log("Imagem enviada para a exchange '%s'.",exchange);

        })

        //fecha a conexão e sai do processo
        setTimeout(function() {
                        console.log('fechando conexão');
                        connection.close();
                        // process.exit(0)
                    }, 500);

    });

}
