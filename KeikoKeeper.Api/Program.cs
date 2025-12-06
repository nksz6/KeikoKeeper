using Microsoft.Extensions.Options;
using Microsoft.EntityFrameworkCore;
using KeikoKeeper.Api.Data;

var builder = WebApplication.CreateBuilder(args);

// Define a name for our CORS policy
var MyAllowSpecificOrigins = "_myAllowSpecificOrigins";

// Configure the CORS policy
builder.Services.AddCors(options =>
{
    options.AddPolicy(name: MyAllowSpecificOrigins,
        policy =>
        {
            policy.WithOrigins("http://localhost:4200")
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
});

// This tells .NET we will be using API Controllers
builder.Services.AddControllers();

builder.Services.AddDbContext<DataContext>(options =>
{
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection"));
});

// These two lines are for Swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    // Use the Swashbuckle middleware for our API documentation
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// Apply the CORS policy
app.UseCors(MyAllowSpecificOrigins);

app.UseAuthorization();

// This maps the routes from our Controller files
app.MapControllers();

await app.RunAsync();
