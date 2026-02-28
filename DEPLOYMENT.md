# Deployment Guide

## Local Development (Current)

Already running! ✅
- Backend: http://localhost:3001
- Frontend: http://localhost:3000

## Production Deployment Options

### Option 1: AWS (Recommended)

#### Architecture
```
CloudFront + S3 (Frontend)
         ↓
API Gateway (REST API)
         ↓
Lambda (Backend + Agent)
         ↓
    ┌────┴────┐
    ↓         ↓
Bedrock   DynamoDB
(Agent)   (Memory)
```

#### Steps

1. **Frontend (S3 + CloudFront)**
```bash
cd frontend
npm run build
aws s3 sync dist/ s3://your-bucket-name
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

2. **Backend (Lambda + API Gateway)**
```bash
# Package backend
cd backend
zip -r function.zip .

# Create Lambda function
aws lambda create-function \
  --function-name devsparks-copilot \
  --runtime nodejs18.x \
  --handler server.handler \
  --zip-file fileb://function.zip

# Create API Gateway
# (Use AWS Console or CDK/Terraform)
```

3. **Database (DynamoDB)**
```bash
# Create tables
aws dynamodb create-table \
  --table-name devsparks-profiles \
  --attribute-definitions AttributeName=userId,AttributeType=S \
  --key-schema AttributeName=userId,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST

aws dynamodb create-table \
  --table-name devsparks-interactions \
  --attribute-definitions AttributeName=userId,AttributeType=S \
  --key-schema AttributeName=userId,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST
```

4. **Enable AWS Bedrock**
- Go to AWS Bedrock console
- Request access to Claude 3 Sonnet
- Update Lambda environment variables

### Option 2: Vercel (Quick Deploy)

#### Frontend
```bash
cd frontend
vercel deploy
```

#### Backend
```bash
cd backend
vercel deploy
```

Update frontend API proxy to point to backend URL.

### Option 3: Docker (Any Cloud)

```bash
# Build images
docker build -t devsparks-frontend ./frontend
docker build -t devsparks-backend ./backend

# Run containers
docker run -p 3000:3000 devsparks-frontend
docker run -p 3001:3001 devsparks-backend
```

Deploy to:
- AWS ECS/Fargate
- Google Cloud Run
- Azure Container Instances
- DigitalOcean App Platform

## Environment Variables

### Backend (.env)
```env
# AWS Configuration
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret

# Application
PORT=3001
NODE_ENV=production

# Features
USE_MOCK=false  # Set to true for demo mode

# Database (if using DynamoDB)
DYNAMODB_PROFILES_TABLE=devsparks-profiles
DYNAMODB_INTERACTIONS_TABLE=devsparks-interactions
```

### Frontend
```env
VITE_API_URL=https://api.your-domain.com
```

## Cost Estimates (AWS)

### Demo/Development
- **S3**: ~$0.50/month
- **CloudFront**: ~$1/month
- **Lambda**: Free tier (1M requests)
- **DynamoDB**: Free tier (25GB)
- **Bedrock**: ~$0.01 per 1K tokens
- **Total**: ~$2-5/month

### Production (1000 users/day)
- **S3**: ~$2/month
- **CloudFront**: ~$10/month
- **Lambda**: ~$5/month
- **DynamoDB**: ~$10/month
- **Bedrock**: ~$50/month
- **Total**: ~$75-100/month

## Monitoring

### CloudWatch (AWS)
```bash
# View logs
aws logs tail /aws/lambda/devsparks-copilot --follow

# Create alarms
aws cloudwatch put-metric-alarm \
  --alarm-name high-error-rate \
  --metric-name Errors \
  --threshold 10
```

### Application Insights
- Add logging to backend
- Track user interactions
- Monitor API response times
- Track Bedrock usage

## Security Checklist

- [ ] Enable HTTPS (CloudFront/Load Balancer)
- [ ] Set up CORS properly
- [ ] Use IAM roles (not access keys)
- [ ] Enable CloudWatch logging
- [ ] Set up rate limiting
- [ ] Validate all inputs
- [ ] Use environment variables for secrets
- [ ] Enable AWS WAF (optional)
- [ ] Set up backup for DynamoDB
- [ ] Monitor costs with AWS Budgets

## Scaling Considerations

### Frontend
- CloudFront handles global distribution
- S3 scales automatically
- Enable compression

### Backend
- Lambda auto-scales
- Consider API Gateway caching
- Use DynamoDB on-demand pricing
- Implement connection pooling

### Database
- DynamoDB auto-scales
- Use GSI for complex queries
- Enable point-in-time recovery
- Set up TTL for old data

## Rollback Plan

1. Keep previous Lambda versions
2. Use CloudFront invalidation carefully
3. Test in staging environment first
4. Monitor error rates after deployment
5. Have rollback commands ready

## CI/CD Pipeline

See `.github/workflows/demo.yml` for GitHub Actions example.

For production:
1. Run tests
2. Build frontend
3. Deploy to staging
4. Run integration tests
5. Deploy to production
6. Monitor metrics

## Support

For deployment issues:
- Check CloudWatch logs
- Verify IAM permissions
- Test API endpoints
- Check CORS configuration
- Verify environment variables

---

**Note**: This is a demo application. For production use, add:
- Authentication (Cognito, Auth0)
- Rate limiting
- Input validation
- Error tracking (Sentry)
- Analytics (Google Analytics, Mixpanel)
- A/B testing
- Feature flags
