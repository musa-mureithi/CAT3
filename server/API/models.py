from django.db import models

class Registration(models.Model):
    name = models.CharField(max_length=100)
    mobile = models.CharField(max_length=20)
    gender = models.CharField(max_length=10)
    dob = models.DateField()
    address = models.TextField()

    def __str__(self):
        return self.name
