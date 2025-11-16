#!/usr/bin/env node
var amqp = require('amqplib/callback_api'); 
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

/**
 * Redimensiona uma imagem para metade da largura e altura.
 * @param {Buffer} imageBuffer - Buffer da imagem original.
 * @returns {Promise<Buffer>} - Buffer da imagem redimensionada.
 */
function resizeImageHalf(imageBuffer) {
    return sharp(imageBuffer)
        .metadata()
        .then(meta => {
            return sharp(imageBuffer)
                .resize(Math.floor(meta.width / 2), Math.floor(meta.height / 2))
                .jpeg({ quality: 50 }) // reduz a qualidade para 50% (reduz em 50%)
                .toBuffer();
        })
        .then(resizedBuffer => {
            // Gera um nome de arquivo único usando timestamp
            const filename = `resized_${Date.now()}.jpg`;
            const outputDir = path.join(__dirname, '..', 'upload_service', 'resize_img');
            const outputPath = path.join(outputDir, filename);

            // Garante que o diretório existe
            fs.mkdirSync(outputDir, { recursive: true });

            // Salva o arquivo
            fs.writeFileSync(outputPath, resizedBuffer);

            return resizedBuffer;
        });
}

// amqp.connect('amqp://admin:admin@localhost', function(error0, connection) {
amqp.connect('amqp://admin:admin@rabbitmq', function(error0, connection) {
    if (error0) {
        console.log(error0)
        throw error0;
    }

    //create communication channel
    connection.createChannel(function(error1, channel) {
        if (error1) {
            throw error1;
        }

        var exchange = 'image_management'; //nome do exchange do tipo 'fanout' que iremos nos conectar e fazer o bind da fila

        //garantindo que o exchange exista antes de usá-lo
        channel.assertExchange(exchange, 'fanout', {
            durable: false
        });

        channel.assertQueue('', {durable: false}, 
            function(error2, q) {
                if (error2) {
                    throw error2;
                }

                console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", q.queue);

                //fazendo o bind da fila temporária ao exchange do tipo 'fanout'
                channel.bindQueue(q.queue, exchange, '');

                //inicia o listener da fila
                channel.consume(q.queue, function(msg) {
                                            console.log('recebeu mensagem para redimensionar a imagem');
                                            // console.log(msg.content)
                                            resizeImageHalf(msg.content)
                                            // if(msg.content) {
                                            //     console.log(" [x] %s", msg.content.toString());
                                            // }
                                        }, 
                                        { noAck: true }
                                );


            });



        




    })

})