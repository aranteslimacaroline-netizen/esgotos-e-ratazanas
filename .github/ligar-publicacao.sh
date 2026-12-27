#!/bin/bash
# Roda uma vez no Cloud Shell do dono do projeto. Deixa só este repositório, no ramo main, publicar o site.
set -e
P=esgotos-e-ratazanas
N=641125323266
R=aranteslimacaroline-netizen/esgotos-e-ratazanas
S=publicar-site@$P.iam.gserviceaccount.com
gcloud config set project $P
gcloud services enable iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com firebasehosting.googleapis.com
gcloud iam service-accounts describe $S >/dev/null 2>&1 || gcloud iam service-accounts create publicar-site --display-name "Publicar o site pelo GitHub"
gcloud iam workload-identity-pools describe github --location global >/dev/null 2>&1 || gcloud iam workload-identity-pools create github --location global
gcloud iam workload-identity-pools providers describe site --workload-identity-pool github --location global >/dev/null 2>&1 || \
  gcloud iam workload-identity-pools providers create-oidc site --workload-identity-pool github --location global \
    --issuer-uri https://token.actions.githubusercontent.com \
    --attribute-mapping "google.subject=assertion.sub,attribute.repository=assertion.repository" \
    --attribute-condition "assertion.repository=='$R' && assertion.ref=='refs/heads/main'"
sleep 10
gcloud projects add-iam-policy-binding $P --member serviceAccount:$S --role roles/firebasehosting.admin --condition None >/dev/null
gcloud iam service-accounts add-iam-policy-binding $S --role roles/iam.workloadIdentityUser \
  --member "principalSet://iam.googleapis.com/projects/$N/locations/global/workloadIdentityPools/github/attribute.repository/$R" >/dev/null
echo TUDO-CERTO
