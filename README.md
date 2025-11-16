# Image Management with RabbitMQ

Este projeto é uma solução para gerenciamento de imagens usando Node.js, Docker e RabbitMQ. Ele permite upload, processamento (resize e thumbnail) e sincronização de imagens entre múltiplos serviços. Utiliza Docker Compose para orquestrar os containers e conta com dois workers distintos que consomem a fila do RabbitMQ para processar as imagens.



## Estrutura do Projeto

```
├── docker-compose.yaml
├── Dockerfile
├── producer_send_image.Dockerfile
├── worker_resize_img.Dockerfile
├── worker_thumb_image.Dockerfile
├── package.json
├── producers_and_consumers/
│   ├── producer_send_image.js
│   ├── worker_resize_img.js
│   ├── worker_thumb_image.js
├── upload_service/
│   ├── index.js
│   ├── original_img/
│   ├── resize_img/
│   ├── thumb_img/
```

## Serviços

- **rabbitmq**: Broker de mensagens para comunicação entre serviços.
- **upload_service**: API Node.js para upload de imagens.
- **worker_resize_img**: Worker para redimensionar imagens.
- **worker_thumb_image**: Worker para gerar thumbnails.

## Volumes Compartilhados

Os serviços compartilham volumes para sincronizar imagens entre containers:
- `shared_data`: Imagens originais
- `shared_data_resize`: Imagens redimensionadas
- `shared_data_thumb`: Thumbnails

## Como rodar

1. Instale Docker e Docker Compose.

2. Execute:
   ```
   docker compose up -d --build
   ```
3. Acesse as APIs:
   - Upload: `http://localhost:3000`
   - RabbitMQ: `http://localhost:15672` (admin/admin)

4. Faça upload de imagens via Postman assim:
    - Método: POST
    - URL: `http://localhost:3000/upload`
    - Body: form-data
      - Key: `image` (type: File)
      - Value: Selecione uma imagem do seu computador

## Observações
- Certifique-se que os caminhos dos volumes estão corretos e compartilhados no Docker Desktop.
- Os uploads feitos em um serviço devem aparecer nos outros, pois os volumes são compartilhados.

## Licença
MIT
