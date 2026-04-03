from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Lead",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=150, verbose_name="Nome")),
                ("whatsapp", models.CharField(max_length=20, verbose_name="WhatsApp")),
                ("email", models.EmailField(max_length=254, verbose_name="E-mail")),
                (
                    "profession",
                    models.CharField(
                        choices=[
                            ("profissional liberal", "Profissional liberal"),
                            ("mentora", "Mentora"),
                            ("prestadora de servico", "Prestadora de serviço"),
                        ],
                        max_length=40,
                        verbose_name="Profissão",
                    ),
                ),
                (
                    "revenue_range",
                    models.CharField(
                        choices=[
                            ("acima de 5k/mes", "Acima de 5k/mês"),
                            ("de 5k a 10k/mes", "De 5k a 10k/mês"),
                            ("de 10k a 30k/mes", "De 10k a 30k/mês"),
                            ("acima de 30k/mes", "Acima de 30k/mês"),
                        ],
                        max_length=40,
                        verbose_name="Faturamento mensal",
                    ),
                ),
                ("goal", models.TextField(verbose_name="Objetivo com a mentoria")),
                ("created_at", models.DateTimeField(auto_now_add=True, verbose_name="Criado em")),
            ],
            options={
                "verbose_name": "Lead",
                "verbose_name_plural": "Leads",
                "ordering": ["-created_at"],
            },
        ),
    ]
